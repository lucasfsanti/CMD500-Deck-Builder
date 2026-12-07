import { afterEach, describe, expect, it, vi } from "vitest";
import { createDeckbuilderHost, toShadowCss, DECKBUILDER_HOST_ID } from "./deckbuilder-host";
import { HIDDEN_ATTRIBUTE, SHOWN_ATTRIBUTE } from "./page-chrome";
import { readFileSync } from "node:fs";
import path from "node:path";

const panelStyles = readFileSync(path.join(__dirname, "../ui/panel.css"), "utf8");

afterEach(() => {
  document.getElementById(DECKBUILDER_HOST_ID)?.remove();
  document.body.innerHTML = "";
  document.documentElement.removeAttribute(SHOWN_ATTRIBUTE);
});

/** LigaMagic's page layout, reduced: header, content, footer. */
function ligaMagicLayout() {
  document.body.innerHTML = `
    <header id="main-header"><div class="l-header-logo"><a><img alt="LigaMagic"></a></div>
      <div class="main-menu"><div class="menu-option"><a>Artigos</a></div></div></header>
    <div id="header-filters"></div>
    <main class="main container"><div id="deck-header"></div></main>
    <footer class="main-footer">rodapé</footer>`;
  return {
    header: document.getElementById("main-header")!,
    main: document.querySelector("main")!,
    footer: document.querySelector("footer")!,
  };
}

describe("createDeckbuilderHost (in-page-deckbuilder task 1.2)", () => {
  it("sits in the page's flow after LigaMagic's content and before its footer, hidden, with an open shadow root (ligamagic-native-chrome)", () => {
    const { main, footer } = ligaMagicLayout();
    const host = createDeckbuilderHost();

    expect(document.getElementById(DECKBUILDER_HOST_ID)).toBe(host.host);
    expect(main.nextElementSibling).toBe(host.host);
    expect(host.host.nextElementSibling).toBe(footer);
    expect(host.host.shadowRoot).toBe(host.shadowRoot);
    expect(host.host.style.position).toBe("relative");
    expect(host.host.style.display).toBe("none");
    expect(host.isVisible()).toBe(false);
  });

  it("show hides only LigaMagic's content, keeps its header untouched, its footer and scrolling; hide restores it", () => {
    const { header, main, footer } = ligaMagicLayout();
    const host = createDeckbuilderHost();

    host.show();
    expect(host.host.style.display).toBe("block");
    expect(host.isVisible()).toBe(true);
    expect(main.hasAttribute(HIDDEN_ATTRIBUTE)).toBe(true);
    expect(main.isConnected).toBe(true);
    expect(header.hasAttribute(HIDDEN_ATTRIBUTE)).toBe(false);
    expect(footer.hasAttribute(HIDDEN_ATTRIBUTE)).toBe(false);
    expect(document.getElementById("header-filters")?.hasAttribute(HIDDEN_ATTRIBUTE)).toBe(false);
    expect(document.documentElement.style.overflow).toBe("");
    // Nothing is added to LigaMagic's header.
    expect(header.textContent).not.toContain("Deckbuilder Enhancer");

    host.hide();
    expect(host.host.style.display).toBe("none");
    expect(main.hasAttribute(HIDDEN_ATTRIBUTE)).toBe(false);
    expect(document.documentElement.hasAttribute(SHOWN_ATTRIBUTE)).toBe(false);
  });

  it("leaves a dialog LigaMagic adds to <body> later visible", () => {
    ligaMagicLayout();
    const host = createDeckbuilderHost();
    host.show();
    const dialog = document.createElement("div");
    dialog.className = "jquery-modal blocker";
    document.body.appendChild(dialog);
    expect(dialog.hasAttribute(HIDDEN_ATTRIBUTE)).toBe(false);
  });

  it("on a page without LigaMagic's layout, hides the page's own elements but not the host", () => {
    document.body.innerHTML = `<div id="deck-header"></div><div class="pdeck-block"></div>`;
    const host = createDeckbuilderHost();
    host.show();
    const hidden = [...document.body.children].filter((el) => el.hasAttribute(HIDDEN_ATTRIBUTE)).map((el) => el.id || el.className);
    expect(hidden).toEqual(["deck-header", "pdeck-block"]);
    expect(host.host.hasAttribute(HIDDEN_ATTRIBUTE)).toBe(false);
  });

  it("injects panel.css with no :root selector left", () => {
    const host = createDeckbuilderHost();
    host.adoptStyles(panelStyles);

    const css = [...host.shadowRoot.querySelectorAll("style")].map((s) => s.textContent).join("\n");
    expect(css).toContain(":host");
    expect(css).not.toMatch(/:root\b/);
    expect(css).not.toMatch(/:host\[|:host:not/);
  });

  it("stops keyboard events from inputs inside the shadow root reaching document listeners (task 2.3)", () => {
    const host = createDeckbuilderHost();
    const input = document.createElement("input");
    host.mountPoint.appendChild(input);
    const insideListener = vi.fn();
    host.mountPoint.addEventListener("keydown", insideListener);
    const documentListener = vi.fn();
    document.addEventListener("keydown", documentListener);

    input.dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true, composed: true }));

    expect(insideListener).toHaveBeenCalledTimes(1);
    expect(documentListener).not.toHaveBeenCalled();
    document.removeEventListener("keydown", documentListener);
  });

  it("destroy removes the host and unhides LigaMagic's content", () => {
    const { main } = ligaMagicLayout();
    const host = createDeckbuilderHost();
    host.show();
    host.destroy();
    expect(document.getElementById(DECKBUILDER_HOST_ID)).toBeNull();
    expect(main.hasAttribute(HIDDEN_ATTRIBUTE)).toBe(false);
  });
});

describe("theme variables inside the shadow root (task 2.2)", () => {
  // jsdom applies no shadow-root stylesheet (computed styles there are
  // empty), so this checks the rewritten rules themselves: the single light
  // token set (ligamagic-visual-identity) sits on the bare :host. The
  // rendered result is checked in a real browser by the verify scripts.
  function tokenIn(css: string, selector: string, token: string): string | undefined {
    const blocks = css.split("}");
    for (const block of blocks) {
      const [selectors, body] = block.split("{");
      if (!selectors || !body) continue;
      if (!selectors.split(",").map((x) => x.trim()).includes(selector)) continue;
      const match = new RegExp(`${token}:\s*([^;]+);`).exec(body);
      if (match) return match[1]!.trim();
    }
    return undefined;
  }

  it("keys the single light token set to :host, with no theme variants", () => {
    const css = toShadowCss(panelStyles);

    expect(tokenIn(css, ":host", "--lmde-bg")).toBe("#ffffff");
    expect(tokenIn(css, ":host", "--lmde-primary")).toBe("#ff5a00");
    expect(css).not.toContain("data-theme");
  });
});

describe("toShadowCss", () => {
  it("rewrites :root and attribute-qualified :root/:host to :host(...)", () => {
    expect(toShadowCss(":root { --a: 1; }")).toBe(":host { --a: 1; }");
    expect(toShadowCss(':root[data-theme="light"] {}')).toBe(':host([data-theme="light"]) {}');
    expect(toShadowCss(':host:not([data-theme="dark"]) {}')).toBe(':host(:not([data-theme="dark"])) {}');
    expect(toShadowCss(":host, :root, * {}")).toBe(":host, :host, * {}");
  });
});

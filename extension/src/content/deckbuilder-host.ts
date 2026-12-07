import { createPageChrome, insertionPoint } from "./page-chrome";

export const DECKBUILDER_HOST_ID = "commander-500-deckbuilder-root";

/**
 * Rewrites panel.css for use inside a shadow root (design Decision 1):
 * `:root` becomes `:host`, and the attribute or `:not()` conditions that were
 * written against `<html>` move inside `:host(...)`, the only form a shadow
 * host can be matched by. Existing `:host`-prefixed variants are normalized the
 * same way, since `:host[...]` and `:host:not(...)` never match.
 */
export function toShadowCss(css: string): string {
  return css
    .replace(/:(?:root|host)((?:\[[^\]]*\]|:not\(\[[^\]]*\]\))+)/g, ":host($1)")
    .replace(/:root\b/g, ":host");
}

export interface DeckbuilderHost {
  readonly host: HTMLElement;
  readonly shadowRoot: ShadowRoot;
  /** The element the React tree renders into. */
  readonly mountPoint: HTMLElement;
  show(): void;
  hide(): void;
  isVisible(): boolean;
  /** Adds a stylesheet to the shadow root, rewritten with `toShadowCss`, after the base reset. */
  adoptStyles(css: string): void;
  destroy(): void;
}

/**
 * Creates the element that hosts the deckbuilder on a LigaMagic page
 * (ligamagic-native-chrome design Decision 1). It sits in the page's own
 * flow, right after LigaMagic's content and before its footer, below
 * LigaMagic's header. While it is shown, LigaMagic's content is hidden in
 * place (see page-chrome.ts) and the page scrolls normally; LigaMagic's
 * header and any dialog it opens stay above the deckbuilder.
 */
export function createDeckbuilderHost(doc: Document = document): DeckbuilderHost {
  const host = doc.createElement("div");
  host.id = DECKBUILDER_HOST_ID;
  // position + z-index 1: a stacking context of its own, so nothing inside
  // (sticky bar, fixed footer, menus) can rise above LigaMagic's header
  // (z-index 2) or dialogs (999 and up), while the fixed footer stays above
  // LigaMagic's own page footer (positioned, z-index auto), which follows
  // the host in the page.
  host.style.cssText = "display: none; position: relative; z-index: 1;";
  const shadowRoot = host.attachShadow({ mode: "open" });
  // Inherited properties (font, color, line-height…) would otherwise flow in
  // from LigaMagic's page through the host. The host's inline style above
  // still wins over this, so its position and display are kept.
  const baseStyle = doc.createElement("style");
  baseStyle.textContent = ":host { all: initial; }";
  shadowRoot.appendChild(baseStyle);
  const mountPoint = doc.createElement("div");
  mountPoint.className = "lmde-mount";
  shadowRoot.appendChild(mountPoint);
  // Keyboard events from deckbuilder inputs stop at the shadow root, after
  // React (listening on mountPoint) has handled them, so LigaMagic's own
  // document-level shortcuts never see keys typed into the deckbuilder.
  for (const type of ["keydown", "keyup", "keypress"]) {
    shadowRoot.addEventListener(type, (event) => event.stopPropagation());
  }
  const { parent, before } = insertionPoint(doc);
  parent.insertBefore(host, before);
  const chrome = createPageChrome(doc, new Set([host]));

  let visible = false;

  return {
    host,
    shadowRoot,
    mountPoint,
    show() {
      if (visible) return;
      visible = true;
      chrome.show();
      host.style.display = "block";
    },
    hide() {
      if (!visible) return;
      visible = false;
      host.style.display = "none";
      chrome.hide();
    },
    isVisible: () => visible,
    adoptStyles(css) {
      const style = doc.createElement("style");
      style.textContent = toShadowCss(css);
      shadowRoot.insertBefore(style, mountPoint);
    },
    destroy() {
      chrome.destroy();
      host.remove();
    },
  };
}

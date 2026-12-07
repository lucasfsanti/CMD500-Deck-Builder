/**
 * LigaMagic's own page chrome while the deckbuilder is shown
 * (ligamagic-native-chrome design Decisions 1–3):
 *
 * - LigaMagic's header (`#main-header`: logo, search, account, notifications,
 *   messages, cart and the main menu) stays on screen and untouched, so every
 *   link and control keeps its original behavior.
 * - The page's content (`body > main`) is hidden in place, never removed, so
 *   LigaMagic's scripts keep working and "Ver página original" shows it again
 *   as it was. It keeps its width while hidden, so charts LigaMagic draws
 *   there still lay out correctly.
 *
 * Nothing is added to LigaMagic's header.
 */

export const HIDDEN_ATTRIBUTE = "data-lmde-hidden";
export const SHOWN_ATTRIBUTE = "data-lmde-deckbuilder";
const STYLE_ID = "lmde-page-chrome-style";

// Hidden content keeps its own width (charts lay out against it) but takes
// no height and paints nothing. The header becomes a stacking context above
// the deckbuilder, so its dropdowns (account, search suggestions) open over
// it the same way they open over LigaMagic's own content.
const PAGE_CSS = `
[${HIDDEN_ATTRIBUTE}] {
  position: absolute !important;
  height: 0 !important;
  min-height: 0 !important;
  overflow: hidden !important;
  visibility: hidden !important;
  pointer-events: none !important;
}
html[${SHOWN_ATTRIBUTE}] #main-header {
  position: relative;
  z-index: 2;
}
`;

const NOT_CONTENT = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "LINK", "META"]);

/**
 * The page's content to hide: `body > main` on LigaMagic's layout, or, on a
 * page without one, every in-flow element of <body> except the header and
 * the extension's own elements. Only elements present now are hidden, so a
 * dialog LigaMagic appends to <body> later stays visible.
 */
export function pageContent(doc: Document, keep: ReadonlySet<Element>): HTMLElement[] {
  const body = doc.body;
  if (!body) return [];
  const mains = Array.from(body.children).filter((el): el is HTMLElement => el.tagName === "MAIN");
  if (mains.length > 0) return mains;
  const view = doc.defaultView;
  return Array.from(body.children).filter((el): el is HTMLElement => {
    if (!(el instanceof HTMLElement) || keep.has(el) || NOT_CONTENT.has(el.tagName)) return false;
    if (el.id === "main-header") return false;
    const position = view?.getComputedStyle(el).position;
    return position !== "fixed" && position !== "absolute";
  });
}

/** Where the deckbuilder host goes: right after LigaMagic's content, before its footer. */
export function insertionPoint(doc: Document): { parent: Node; before: Node | null } {
  const body = doc.body ?? doc.documentElement;
  const main = Array.from(body.children).filter((el) => el.tagName === "MAIN").pop();
  if (main) return { parent: body, before: main.nextSibling };
  const header = doc.getElementById("main-header");
  if (header?.parentNode === body) return { parent: body, before: header.nextSibling };
  return { parent: body, before: body.firstChild };
}

function ensureStyle(doc: Document): void {
  if (doc.getElementById(STYLE_ID)) return;
  const style = doc.createElement("style");
  style.id = STYLE_ID;
  style.textContent = PAGE_CSS;
  (doc.head ?? doc.documentElement).appendChild(style);
}

export interface PageChrome {
  /** Hides LigaMagic's content, keeping its header. */
  show(): void;
  /** Restores LigaMagic's page exactly as it was. */
  hide(): void;
  destroy(): void;
}

export function createPageChrome(doc: Document, keep: ReadonlySet<Element>): PageChrome {
  let hidden: HTMLElement[] = [];
  return {
    show() {
      ensureStyle(doc);
      doc.documentElement.setAttribute(SHOWN_ATTRIBUTE, "");
      hidden = pageContent(doc, keep);
      for (const el of hidden) el.setAttribute(HIDDEN_ATTRIBUTE, "");
    },
    hide() {
      doc.documentElement.removeAttribute(SHOWN_ATTRIBUTE);
      for (const el of hidden) el.removeAttribute(HIDDEN_ATTRIBUTE);
      hidden = [];
    },
    destroy() {
      this.hide();
      doc.getElementById(STYLE_ID)?.remove();
    },
  };
}

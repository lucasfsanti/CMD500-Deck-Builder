import { formatById, formatByLabel, unknownFormat, type FormatRules } from "../format/formats";

/**
 * Reads what the deckbuilder shows from LigaMagic's own deck header
 * (`#deck-header`): the deck's name, the format it is saved with, and its
 * "☰" menu. The deckbuilder never re-implements the menu's actions: it lists
 * the page's own entries and activates the original element, so every action
 * keeps LigaMagic's behavior (ligamagic-native-chrome design Decision 4).
 */

export interface DeckFormatInfo {
  /** The format as LigaMagic names it, e.g. "Commander 500". */
  label: string;
  /** What this format checks (all-ligamagic-formats); nothing for a format the table does not know. */
  rules: FormatRules;
}

/** The format the deck is saved with on LigaMagic, or undefined when the page shows none. */
export function readDeckFormat(doc: Document): DeckFormatInfo | undefined {
  const link = doc.querySelector<HTMLAnchorElement>("#deck-header .format a");
  const container = link ?? doc.querySelector<HTMLElement>("#deck-header .format");
  const label = container?.textContent?.trim();
  if (!label) return undefined;
  let rules: FormatRules | undefined;
  const href = link?.getAttribute("href");
  if (href) {
    try {
      const id = new URL(href, "https://www.ligamagic.com.br/").searchParams.get("filtro_formato");
      if (id) rules = formatById(id);
    } catch {
      // A malformed href falls back to the label below.
    }
  }
  rules ??= formatByLabel(label) ?? unknownFormat(label);
  return { label, rules };
}

/** The deck's name as LigaMagic shows it in the deck header. */
export function readDeckName(doc: Document): string | undefined {
  const title = doc.querySelector("#deck-header .title");
  if (!title) return undefined;
  // The name is the title's own <span>; the menu's labels live in .menu.
  const span = Array.from(title.children).find((el) => el.tagName === "SPAN" && !el.closest(".menu"));
  return span?.textContent?.trim() || undefined;
}

export interface DeckMenuEntry {
  label: string;
  /** The page's own menu element; activating the entry clicks it. Absent on a submenu heading. */
  element?: HTMLElement;
  /** Entries of a submenu ("Exportar", "Imprimir"). */
  children?: DeckMenuEntry[];
}

/** The text of a menu element without its submenu's labels. */
function ownLabel(el: Element): string {
  if (el.tagName === "A") return el.textContent?.replace(/\s+/g, " ").trim() ?? "";
  return Array.from(el.childNodes)
    .filter((node) => node.nodeType === 3 || (node instanceof Element && !node.classList.contains("menu_sub") && !node.classList.contains("arrow")))
    .map((node) => node.textContent ?? "")
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

function readEntries(container: Element): DeckMenuEntry[] {
  const entries: DeckMenuEntry[] = [];
  for (const child of Array.from(container.children)) {
    if (!(child instanceof HTMLElement)) continue;
    const sub = child.querySelector(":scope > .menu_sub");
    if (sub) {
      const children = readEntries(sub);
      const label = ownLabel(child);
      if (label && children.length > 0) entries.push({ label, children });
      continue;
    }
    const label = ownLabel(child);
    if (label) entries.push({ label, element: child });
  }
  return entries;
}

/**
 * The deck header's menu, in the page's order, as LigaMagic renders it for
 * the current user (owner-only entries included only when present). Read on
 * each open, so a label LigaMagic changes on the fly stays current.
 */
export function readDeckMenu(doc: Document): DeckMenuEntry[] {
  const menu = doc.querySelector("#deck-header .menu-opcoes");
  return menu ? readEntries(menu) : [];
}

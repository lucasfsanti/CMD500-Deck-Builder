// LigaMagic's deck editor form (`#formNewDeck` on `?view=dks/editar&id=`):
// filling its five list fields, and reading the problems LigaMagic's own
// validation shows on it. Used by both saves: in a hidden frame on the deck
// page (save-without-leaving-deck) and on the visible editor page (fallback).
//
// How LigaMagic reports problems, from its `decks-v75` script:
// - `mydecks.warning(title, html)` writes `<b>title</b><hr/>html` into
//   `#popupAlertMsg` and opens `#popupAlert` as a modal.
// - `listShowErrors` fills `#lst-error-dk` / `-side` / `-maybe` with one
//   `<div>` per textarea line (split on "\n"); an invalid line's `<img>` has
//   `title="Linha inválida."`.
// - An invalid commander or partner shows `#dks-commander-card-error` or
//   `#dks-commanderparceiro-card-error`.

import type { SaveLineCardIds, SaveListField, SaveLists } from "./save-handoff";

function setField(form: HTMLFormElement, name: string, value: string): void {
  const field = form.querySelector<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(`[name="${name}"]`);
  if (!field) return;
  field.value = value;
  field.dispatchEvent(new Event("input", { bubbles: true }));
  field.dispatchEvent(new Event("change", { bubbles: true }));
}

/** How LigaMagic's editor spells a name: no accents, any case. */
function foldName(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toLowerCase();
}

function fieldValue(form: HTMLFormElement, name: string): string {
  return form.querySelector<HTMLInputElement>(`[name="${name}"]`)?.value ?? "";
}

/** Whether an editor field holds this card, under any of its names. */
function holds(value: string, name: string, aliases: string[] | undefined): boolean {
  const folded = foldName(value);
  return !!folded && [name, ...(aliases ?? [])].some((n) => foldName(n) === folded);
}

/**
 * LigaMagic's deck page lists commander and partner under one "Comandante
 * (2)" header in name order, so it doesn't say which is which; its editor
 * does. When the save holds the same pair the editor has, the editor's
 * order is kept (with the lines behind them), so a save doesn't swap the
 * deck's commander and partner.
 */
export function keepEditorCommanderOrder(
  form: HTMLFormElement,
  lists: SaveLists,
  lineCardIds?: SaveLineCardIds,
): { lists: SaveLists; lineCardIds?: SaveLineCardIds } {
  const commander = fieldValue(form, "txt_deck_commander");
  const partner = fieldValue(form, "txt_deck_commanderparceiro");
  const swapped =
    !!lists.commander &&
    !!lists.partner &&
    holds(commander, lists.partner, lists.partnerAliases) &&
    holds(partner, lists.commander, lists.commanderAliases);
  if (!swapped) return { lists, lineCardIds };
  return {
    lists: {
      ...lists,
      commander: lists.partner,
      partner: lists.commander,
      commanderAliases: lists.partnerAliases,
      partnerAliases: lists.commanderAliases,
    },
    lineCardIds: lineCardIds && { ...lineCardIds, commander: lineCardIds.partner, partner: lineCardIds.commander },
  };
}

/** Writes the five list fields; every other field keeps what LigaMagic loaded. */
export function fillForm(form: HTMLFormElement, { lists }: { lists: SaveLists }): void {
  const commanderChanged = !holds(fieldValue(form, "txt_deck_commander"), lists.commander, lists.commanderAliases);
  setField(form, "txt_deck_commander", lists.commander);
  // The chosen printing belongs to the old commander.
  if (commanderChanged) setField(form, "txt_deck_commander_edicao", "");
  const partnerChanged = !holds(fieldValue(form, "txt_deck_commanderparceiro"), lists.partner, lists.partnerAliases);
  setField(form, "txt_deck_commanderparceiro", lists.partner);
  if (partnerChanged) setField(form, "txt_deck_commanderparceiro_edicao", "");
  setField(form, "txt_deck", lists.main);
  setField(form, "txt_side", lists.side);
  setField(form, "txt_maybe", lists.maybe);
}

/** Submits the form with LigaMagic's own button, so its `onsubmit` validation runs. */
export function submitForm(form: HTMLFormElement): void {
  const button = form.querySelector<HTMLElement>('[name="btCadDeck"]');
  if (typeof form.requestSubmit === "function") form.requestSubmit(button ?? undefined);
  else button?.click();
}

function isShown(el: Element | null): el is HTMLElement {
  if (!el || el.nodeType !== 1) return false;
  for (let node: Element | null = el; node; node = node.parentElement) {
    const html = node as HTMLElement;
    if (html.style?.display === "none" || html.hidden) return false;
  }
  return true;
}

/** LigaMagic's own rejection signs: its alert popup, or a marked list line. */
export function showsRejection(doc: Document): boolean {
  const popup = doc.getElementById("popupAlertMsg");
  if (isShown(popup) && (popup.textContent ?? "").trim()) return true;
  return [...doc.querySelectorAll("#formNewDeck .dks-lst-error")].some(
    (el) => isShown(el) && el.childElementCount + (el.textContent ?? "").trim().length > 0,
  );
}

/** LigaMagic's popup message: its bold title, and its text as lines. */
export interface EditorMessage {
  title?: string;
  lines: string[];
}

/** A list line LigaMagic marked as invalid. */
export interface FlaggedLine {
  list: SaveListField;
  /** The line's index in the submitted list (0 for commander and partner). */
  index: number;
  /** The line as submitted, e.g. "1 Preordain". */
  text: string;
  /** The deckbuilder card behind the line, when known. */
  cardId?: string;
}

export interface EditorErrors {
  message?: EditorMessage;
  lines: FlaggedLine[];
}

const LIST_MARKERS: Array<[SaveListField, string]> = [
  ["main", "lst-error-dk"],
  ["side", "lst-error-side"],
  ["maybe", "lst-error-maybe"],
];
const CARD_MARKERS: Array<[SaveListField, string]> = [
  ["commander", "dks-commander-card-error"],
  ["partner", "dks-commanderparceiro-card-error"],
];

/** Reads what LigaMagic's validation shows on its editor: the popup and the marked lines. */
export function readEditorErrors(doc: Document, lists: SaveLists, lineCardIds?: SaveLineCardIds): EditorErrors {
  const popup = doc.getElementById("popupAlertMsg");
  const message = isShown(popup) && (popup.textContent ?? "").trim() ? readMessage(popup) : undefined;

  const lines: FlaggedLine[] = [];
  const flag = (list: SaveListField, index: number, text: string) => {
    if (!text.trim()) return;
    lines.push({ list, index, text: text.trim(), cardId: lineCardIds?.[list][index] });
  };
  for (const [list, id] of CARD_MARKERS) {
    if (isShown(doc.getElementById(id))) flag(list, 0, lists[list]);
  }
  for (const [list, id] of LIST_MARKERS) {
    const marker = doc.getElementById(id);
    if (!isShown(marker)) continue;
    const submitted = lists[list].split("\n");
    [...marker.children].forEach((row, index) => {
      if (row.querySelector("img[title]")?.getAttribute("title")?.trim()) flag(list, index, submitted[index] ?? "");
    });
  }
  return { message, lines };
}

const BLOCK_TAGS = new Set(["DIV", "P", "HR", "LI", "UL", "OL", "TABLE", "TR", "H1", "H2", "H3", "H4", "H5", "H6"]);

function flatten(node: Node): string {
  if (node.nodeType === 3) return node.textContent ?? "";
  if (node.nodeType !== 1) return "";
  const el = node as Element;
  if (el.tagName === "BR") return "\n";
  const inner = [...el.childNodes].map(flatten).join("");
  return BLOCK_TAGS.has(el.tagName) ? `\n${inner}\n` : inner;
}

function toLines(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .map((line) => line.replace(/^Ops!\s*/i, ""))
    .filter(Boolean);
}

/** `<b>title</b><hr/>body`, as `mydecks.warning` writes it; without an `<hr>`, all body. */
function readMessage(popup: HTMLElement): EditorMessage {
  const nodes = [...popup.childNodes];
  const hr = nodes.findIndex((n) => n.nodeType === 1 && (n as Element).tagName === "HR");
  if (hr < 0) return { lines: toLines(nodes.map(flatten).join("")) };
  const title = toLines(nodes.slice(0, hr).map(flatten).join("")).join(" ");
  const body = toLines(nodes.slice(hr + 1).map(flatten).join(""));
  // "Preenchimento inválido" ends with examples of line formats for typing by
  // hand; LigaMagic Deckbuilder Enhancer writes the lines, so they don't help here.
  const examples = body.findIndex((line) => /^Exemplo/i.test(line));
  return { title: title || undefined, lines: examples > 0 ? body.slice(0, examples) : body };
}

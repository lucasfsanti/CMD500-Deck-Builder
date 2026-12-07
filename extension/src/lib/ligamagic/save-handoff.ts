// Save hand-off (design Decision 9): the deck page writes what to save to
// the tab's own sessionStorage and opens LigaMagic's editor in the same tab;
// the content script on the editor fills LigaMagic's form and submits it with
// LigaMagic's own button. sessionStorage is per tab and survives same-origin
// navigation, so "same tab" needs no tab id.

import type { DeckCard } from "../deck/types";
import { formatLine } from "../export/generate-decklist";
import { groupCardsByZone } from "../organizer/group-sort";

/** A pending save older than this is discarded untouched. */
export const PENDING_SAVE_MAX_AGE_MS = 2 * 60 * 1000;

export interface SaveLists {
  /** `txt_deck_commander`. */
  commander: string;
  /** `txt_deck_commanderparceiro`. */
  partner: string;
  /**
   * Every name the commander goes by (English, Portuguese), to recognize it
   * in LigaMagic's editor, which holds it in Portuguese without accents.
   */
  commanderAliases?: string[];
  /** Every name the partner goes by, as for `commanderAliases`. */
  partnerAliases?: string[];
  /** `txt_deck`: Main Deck. */
  main: string;
  /** `txt_side`: Sideboard. */
  side: string;
  /** `txt_maybe`: Maybeboard. */
  maybe: string;
}

export type SaveStatus =
  /** Written on the deck page; the editor runner hasn't acted yet. */
  | "pending"
  /** The editor runner submitted LigaMagic's form. */
  | "submitted"
  /** LigaMagic rejected it and the user chose "Voltar ao LigaMagic Deckbuilder Enhancer". */
  | "restore";

export interface PendingSave {
  createdAt: number;
  status: SaveStatus;
  lists: SaveLists;
  /** The deckbuilder's cards when the save started, restored on rejection. */
  workingCopy: DeckCard[];
  /** Typed prices by card name, reapplied after a successful save. */
  manualPrices: Record<string, number>;
}

/** The slice of `Storage` the hand-off uses; `window.sessionStorage` in production. */
export type SaveStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export function pendingSaveKey(deckId: string): string {
  return `ligamagic-deckbuilder-enhancer:pendingSave:${deckId}`;
}

/** The deckbuilder card id behind each line of each list field, by line index. */
export type SaveLineCardIds = Record<SaveListField, string[]>;

/** The five list fields of LigaMagic's editor, by their `SaveLists` key. */
export type SaveListField = "commander" | "partner" | "main" | "side" | "maybe";

/**
 * Builds LigaMagic's five list fields from the deckbuilder's cards, with the
 * card behind each line, so a line LigaMagic flags points back at a card
 * (save-without-leaving-deck Decision 3).
 */
export function buildSaveListsWithCards(cards: DeckCard[]): { lists: SaveLists; lineCardIds: SaveLineCardIds } {
  const byZone = groupCardsByZone(cards.filter((c) => c.quantity > 0));
  const lines = (list: DeckCard[]) => list.map(formatLine).join("\n");
  const ids = (list: DeckCard[]) => list.map((c) => c.id);
  const aliases = (card: DeckCard | undefined) =>
    card ? [...new Set([card.name, card.pageNamePt].filter((n): n is string => !!n))] : [];
  const commander = byZone.comandante.slice(0, 1);
  const partner = byZone.comandanteParceiro.slice(0, 1);
  return {
    lists: {
      commander: commander[0]?.name ?? "",
      partner: partner[0]?.name ?? "",
      commanderAliases: aliases(commander[0]),
      partnerAliases: aliases(partner[0]),
      main: lines(byZone.mainDeck),
      side: lines(byZone.sideboard),
      maybe: lines(byZone.maybeboard),
    },
    lineCardIds: {
      commander: ids(commander),
      partner: ids(partner),
      main: ids(byZone.mainDeck),
      side: ids(byZone.sideboard),
      maybe: ids(byZone.maybeboard),
    },
  };
}

/** Builds LigaMagic's five list fields from the deckbuilder's cards. */
export function buildSaveLists(cards: DeckCard[]): SaveLists {
  return buildSaveListsWithCards(cards).lists;
}

/** Typed prices by card name; the name is how a recaptured card is matched. */
export function collectManualPrices(cards: DeckCard[]): Record<string, number> {
  const prices: Record<string, number> = {};
  for (const c of cards) {
    if (c.manualPrice && c.pageLowestPrice !== undefined) prices[c.name] = c.pageLowestPrice;
  }
  return prices;
}

/** Applies saved manual prices to freshly captured cards, matched by name. */
export function applyManualPrices(cards: DeckCard[], manualPrices: Record<string, number>): DeckCard[] {
  const byName = new Map(Object.entries(manualPrices).map(([name, price]) => [name.trim().toLowerCase(), price]));
  return cards.map((c) => {
    const price = byName.get(c.name.trim().toLowerCase());
    return price === undefined ? c : { ...c, pageLowestPrice: price, manualPrice: true as const };
  });
}

export function readPendingSave(storage: SaveStorage, deckId: string): PendingSave | undefined {
  let raw: string | null;
  try {
    raw = storage.getItem(pendingSaveKey(deckId));
  } catch {
    return undefined;
  }
  if (!raw) return undefined;
  try {
    const entry: unknown = JSON.parse(raw);
    return isPendingSave(entry) ? entry : undefined;
  } catch {
    return undefined;
  }
}

export function writePendingSave(storage: SaveStorage, deckId: string, entry: PendingSave): void {
  storage.setItem(pendingSaveKey(deckId), JSON.stringify(entry));
}

export function deletePendingSave(storage: SaveStorage, deckId: string): void {
  storage.removeItem(pendingSaveKey(deckId));
}

export function isFresh(entry: PendingSave, now: number): boolean {
  return now - entry.createdAt <= PENDING_SAVE_MAX_AGE_MS && now >= entry.createdAt;
}

export function editorUrl(origin: string, deckId: string): string {
  return `${origin}/?view=dks/editar&id=${encodeURIComponent(deckId)}`;
}

export function deckUrl(origin: string, deckId: string): string {
  return `${origin}/?view=dks/deck&id=${encodeURIComponent(deckId)}`;
}

function isPendingSave(value: unknown): value is PendingSave {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  const lists = v.lists as Record<string, unknown> | undefined;
  return (
    typeof v.createdAt === "number" &&
    (v.status === "pending" || v.status === "submitted" || v.status === "restore") &&
    typeof lists === "object" &&
    lists !== null &&
    ["commander", "partner", "main", "side", "maybe"].every((k) => typeof lists[k] === "string") &&
    Array.isArray(v.workingCopy) &&
    typeof v.manualPrices === "object" &&
    v.manualPrices !== null
  );
}

import type { DeckCard } from "../deck/types";

/** Commander's limit (100 cards minus the commander), the default when no cap is given. */
export const CARD_COUNT_CAP = 99;

const CARD_COUNT_ZONES = new Set(["mainDeck", "comandanteParceiro"]);

/**
 * Whether a card counts toward the 99-card Commander limit: only Main Deck
 * and the partner commander (Comandante Parceiro) count — the primary
 * Comandante and Maybeboard don't occupy a deck slot. Unlike budget, basic
 * lands DO count here, since they occupy real deck slots under Commander's
 * rules.
 */
export function isCardCountCounted(card: DeckCard): boolean {
  return CARD_COUNT_ZONES.has(card.zone);
}

export interface CardCountResult {
  /** The limit the total was checked against. */
  cap: number;
  total: number;
  isOverCap: boolean;
  overAmount: number;
}

/**
 * Computes the deck's card count against its format's limit (99 for
 * Commander, 59 for Brawl…), per deck-size-limit's spec: counts only Main Deck and Comandante Parceiro,
 * summing each card's quantity.
 */
export function calculateCardCount(cards: DeckCard[], cap: number = CARD_COUNT_CAP): CardCountResult {
  let total = 0;
  for (const card of cards) {
    if (!isCardCountCounted(card)) continue;
    total += card.quantity;
  }

  const isOverCap = total > cap;
  return {
    cap,
    total,
    isOverCap,
    overAmount: isOverCap ? total - cap : 0,
  };
}

/** The deck's own slots: commanders and Main Deck (not Sideboard or Maybeboard). */
const DECK_SIZE_ZONES = new Set(["comandante", "comandanteParceiro", "mainDeck"]);

/**
 * The deck's card total in a format without a card-count limit
 * (all-ligamagic-formats): commanders plus Main Deck, Sideboard and
 * Maybeboard left out. Shown without a limit.
 */
export function countDeckCards(cards: DeckCard[]): number {
  let total = 0;
  for (const card of cards) {
    if (DECK_SIZE_ZONES.has(card.zone)) total += card.quantity;
  }
  return total;
}

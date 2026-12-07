import { isBasicLand, type DeckCard } from "../deck/types";

/** Commander 500's cap, the default when no cap is given. */
export const BUDGET_CAP = 500;

export interface BudgetResult {
  /** The cap the total was checked against, in BRL. */
  cap: number;
  total: number;
  isOverCap: boolean;
  overAmount: number;
  isComplete: boolean;
  cardsMissingPrice: DeckCard[];
}

const BUDGET_COUNTED_ZONES = new Set(["mainDeck", "comandanteParceiro", "sideboard"]);

/**
 * Whether a card counts toward a budget format's total at all: Main Deck,
 * the partner commander (Comandante Parceiro) and Sideboard count — the
 * primary Comandante stays free, and Maybeboard isn't part of the submitted
 * decklist at all. Basic lands never count, in any zone.
 */
export function isBudgetCounted(card: DeckCard): boolean {
  return BUDGET_COUNTED_ZONES.has(card.zone) && !isBasicLand(card.name);
}

/**
 * Computes the deck's budget total against its format's cap (R$500 for
 * Commander 500, R$250 for Commander 250…), per budget-tracking's spec: counts Main Deck, Comandante Parceiro and
 * Sideboard, excludes basic lands, sums the lowest LigaMagic price across remaining cards, and flags
 * the total as incomplete rather than silently treating an unresolved price
 * as R$0.
 */
export function calculateBudget(cards: DeckCard[], cap: number = BUDGET_CAP): BudgetResult {
  let total = 0;
  const cardsMissingPrice: DeckCard[] = [];

  for (const card of cards) {
    if (!isBudgetCounted(card)) continue;

    if (card.pageLowestPrice === undefined) {
      cardsMissingPrice.push(card);
      continue;
    }
    total += card.pageLowestPrice * card.quantity;
  }

  const isOverCap = total > cap;
  return {
    cap,
    total,
    isOverCap,
    overAmount: isOverCap ? total - cap : 0,
    isComplete: cardsMissingPrice.length === 0,
    cardsMissingPrice,
  };
}

export interface DeckValueResult {
  total: number;
  isComplete: boolean;
  cardsMissingPrice: DeckCard[];
}

/** Every zone of the deck itself: everything but Maybeboard. */
const DECK_VALUE_ZONES = new Set(["comandante", "comandanteParceiro", "mainDeck", "sideboard"]);

/**
 * The deck's total value in a format without a budget (all-ligamagic-formats):
 * the lowest LigaMagic price of every card in the deck — commanders, Main
 * Deck and Sideboard, basic lands included — with Maybeboard left out. Shown
 * without a cap; a card without a price marks the total incomplete, as in
 * `calculateBudget`.
 */
export function calculateDeckValue(cards: DeckCard[]): DeckValueResult {
  let total = 0;
  const cardsMissingPrice: DeckCard[] = [];
  for (const card of cards) {
    if (!DECK_VALUE_ZONES.has(card.zone)) continue;
    if (card.pageLowestPrice === undefined) {
      cardsMissingPrice.push(card);
      continue;
    }
    total += card.pageLowestPrice * card.quantity;
  }
  return { total, isComplete: cardsMissingPrice.length === 0, cardsMissingPrice };
}

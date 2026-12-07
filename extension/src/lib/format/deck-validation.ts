import type { DeckCard } from "../deck/types";
import type { FormatRules } from "./formats";
import { calculateBudget, calculateDeckValue, type BudgetResult, type DeckValueResult } from "../budget/calculate-budget";
import { calculateCardCount, countDeckCards, type CardCountResult } from "../organizer/calculate-card-count";
import { checkLegality, type LegalityResult } from "../legality/check-legality";

export interface DeckValidation {
  /** Only for a budget format: the total checked against its cap. */
  budget?: BudgetResult;
  /** For any other format: the deck's total value, shown without a cap. */
  value?: DeckValueResult;
  /** Only for a format built around a commander: the count checked against its limit. */
  cardCount?: CardCountResult;
  /** For any other format: the deck's card total, shown without a limit. */
  deckCards?: number;
  legality: LegalityResult;
}

/**
 * What the deck's format checks (all-ligamagic-formats): every format shows
 * a total value and a card total, but only budget formats check the value
 * against a cap and only formats with a commander check the count against a
 * limit. Legality comes from the format's own source.
 */
export function validateDeck(cards: DeckCard[], format: FormatRules): DeckValidation {
  return {
    ...(format.budgetCap !== undefined
      ? { budget: calculateBudget(cards, format.budgetCap) }
      : { value: calculateDeckValue(cards) }),
    ...(format.cardCountCap !== undefined
      ? { cardCount: calculateCardCount(cards, format.cardCountCap) }
      : { deckCards: countDeckCards(cards) }),
    legality: checkLegality(cards, format),
  };
}

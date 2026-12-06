import type { DeckCard } from "../deck/types";
import type { FormatRules } from "./formats";
import { calculateBudget, type BudgetResult } from "../budget/calculate-budget";
import { calculateCardCount, type CardCountResult } from "../organizer/calculate-card-count";
import { checkLegality, type LegalityResult } from "../legality/check-legality";

export interface DeckValidation {
  /** Only for a budget format. */
  budget?: BudgetResult;
  /** Only for a format built around a commander. */
  cardCount?: CardCountResult;
  legality: LegalityResult;
}

/**
 * What the deck's format checks (all-ligamagic-formats): budget only for
 * budget formats, card count only for formats with a commander, legality
 * from the format's own source.
 */
export function validateDeck(cards: DeckCard[], format: FormatRules): DeckValidation {
  return {
    ...(format.budgetCap !== undefined ? { budget: calculateBudget(cards, format.budgetCap) } : {}),
    ...(format.cardCountCap !== undefined ? { cardCount: calculateCardCount(cards, format.cardCountCap) } : {}),
    legality: checkLegality(cards, format),
  };
}

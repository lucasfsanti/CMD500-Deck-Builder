import type { ReactNode } from "react";
import type { BudgetResult } from "../../lib/budget/calculate-budget";
import type { CardCountResult } from "../../lib/organizer/calculate-card-count";
import type { LegalityResult } from "../../lib/legality/check-legality";
import type { FormatRules } from "../../lib/format/formats";
import { BudgetGauge } from "./BudgetGauge";
import { CardCountGauge } from "./CardCountGauge";
import { LegalitySummary } from "./LegalitySummary";

export interface DeckStatus {
  /** Only for a budget format (all-ligamagic-formats). */
  budget?: BudgetResult;
  /** Only for a format built around a commander. */
  cardCount?: CardCountResult;
  legality: LegalityResult;
  format: FormatRules;
}

export interface DeckFooterProps {
  /** The deck's numbers; absent until the deck has been read. */
  status?: DeckStatus;
  /** What sits at the footer's right end ("Ver página original" on LigaMagic's page). */
  action?: ReactNode;
}

/**
 * Whether the deck is valid, always in view: a footer fixed to the bottom
 * of the viewport with the budget and the card count (where the format has
 * them) and legality.
 */
export function DeckFooter({ status, action }: DeckFooterProps) {
  return (
    <footer className="c500-footer" aria-label="Validade do deck">
      {status && (
        <>
          {status.budget && <BudgetGauge budget={status.budget} />}
          {status.cardCount && <CardCountGauge cardCount={status.cardCount} />}
          <LegalitySummary legality={status.legality} format={status.format} />
        </>
      )}
      {action && <div className="c500-footer__action">{action}</div>}
    </footer>
  );
}

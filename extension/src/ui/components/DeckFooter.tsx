import type { ReactNode } from "react";
import type { LegalityResult } from "../../lib/legality/check-legality";
import type { FormatRules } from "../../lib/format/formats";
import { LegalitySummary } from "./LegalitySummary";

export interface DeckStatus {
  legality: LegalityResult;
  format: FormatRules;
}

export interface DeckFooterProps {
  /** The deck's legality; absent until the deck has been read. */
  status?: DeckStatus;
  /** What sits at the footer's right end ("Ver página original" on LigaMagic's page). */
  action?: ReactNode;
}

/**
 * A footer fixed to the bottom of the viewport with the deck's legality.
 * The deck's value and card total sit in the deck bar, beside card search
 * (DeckTotals).
 */
export function DeckFooter({ status, action }: DeckFooterProps) {
  return (
    <footer className="lmde-footer" aria-label="Validade do deck">
      {status && (
        <LegalitySummary legality={status.legality} format={status.format} />
      )}
      {action && <div className="lmde-footer__action">{action}</div>}
    </footer>
  );
}

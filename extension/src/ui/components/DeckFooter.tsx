import type { ReactNode } from "react";
import type { DeckValidation } from "../../lib/format/deck-validation";
import type { FormatRules } from "../../lib/format/formats";
import { BudgetGauge } from "./BudgetGauge";
import { CardCountGauge } from "./CardCountGauge";
import { FooterStat } from "./FooterStat";
import { LegalitySummary } from "./LegalitySummary";

export interface DeckStatus extends DeckValidation {
  format: FormatRules;
}

export interface DeckFooterProps {
  /** The deck's numbers; absent until the deck has been read. */
  status?: DeckStatus;
  /** What sits at the footer's right end ("Ver página original" on LigaMagic's page). */
  action?: ReactNode;
}

function formatBrl(amount: number): string {
  return `R$${amount.toFixed(2).replace(".", ",")}`;
}

function missingPriceNote(count: number): string | undefined {
  if (count === 0) return undefined;
  return `${count} ${count === 1 ? "carta sem preço" : "cartas sem preço"}`;
}

/**
 * Whether the deck is valid, always in view: a footer fixed to the bottom
 * of the viewport with the deck's value, its card total and legality. The
 * value and the total are gauges against the format's cap only where the
 * format has one (all-ligamagic-formats); otherwise plain totals.
 */
export function DeckFooter({ status, action }: DeckFooterProps) {
  return (
    <footer className="c500-footer" aria-label="Validade do deck">
      {status && (
        <>
          {status.budget && <BudgetGauge budget={status.budget} />}
          {status.value && (
            <FooterStat
              amount={formatBrl(status.value.total)}
              label="valor total"
              note={missingPriceNote(status.value.cardsMissingPrice.length)}
            />
          )}
          {status.cardCount && <CardCountGauge cardCount={status.cardCount} />}
          {status.deckCards !== undefined && (
            <FooterStat amount={String(status.deckCards)} label={status.deckCards === 1 ? "carta" : "cartas"} />
          )}
          <LegalitySummary legality={status.legality} format={status.format} />
        </>
      )}
      {action && <div className="c500-footer__action">{action}</div>}
    </footer>
  );
}

import { useId } from "react";
import type { DeckValidation } from "../../lib/format/deck-validation";

export type DeckTotalsProps = Pick<DeckValidation, "budget" | "value">;

function formatBrl(amount: number): string {
  return `R$${amount.toFixed(2).replace(".", ",")}`;
}

function percent(total: number, cap: number): string {
  return `${Math.round((total / cap) * 100)}%`;
}

function missingPriceNote(count: number): string | undefined {
  if (count === 0) return undefined;
  return `${count} ${count === 1 ? "carta sem preço" : "cartas sem preço"}`;
}

interface DeckTotalProps {
  amount: string;
  /** ok: within the format's cap; over: above it; neutral: the format has no cap. */
  state: "ok" | "over" | "neutral";
  /** What hovering (or focusing) the figure shows: the share of the cap, what is left or over. */
  details: (string | undefined)[];
  /** The figure's accessible name. */
  label: string;
  className: string;
}

function DeckTotal({ amount, state, details, label, className }: DeckTotalProps) {
  const tipId = useId();
  const lines = details.filter((d): d is string => Boolean(d));
  return (
    <div
      className={`lmde-total lmde-total--${state} ${className}`}
      // Focusable, so the details also open from the keyboard and with a tap.
      tabIndex={0}
      aria-label={label}
      aria-describedby={tipId}
    >
      <span className="lmde-total__amount">{amount}</span>
      <span className="lmde-total__tip" role="tooltip" id={tipId}>
        {lines.map((line) => (
          <span key={line} className="lmde-total__tip-line">
            {line}
          </span>
        ))}
      </span>
    </div>
  );
}

/**
 * The deck's value, in the deck bar beside "Salvar". In a budget format it
 * is colored by whether it fits the budget (green within, red above), and
 * its share of the budget and what is left or over show on hover or focus;
 * any other format shows a plain total.
 */
export function DeckTotals({ budget, value }: DeckTotalsProps) {
  return (
    <div className="lmde-totals">
      {budget && (
        <DeckTotal
          className="lmde-total--value"
          amount={formatBrl(budget.total)}
          state={budget.isOverCap ? "over" : "ok"}
          label={`Valor total: ${formatBrl(budget.total)} de ${formatBrl(budget.cap)}`}
          details={[
            `${percent(budget.total, budget.cap)} do limite de ${formatBrl(budget.cap)}`,
            budget.isOverCap
              ? `${formatBrl(budget.overAmount)} acima do limite`
              : `${formatBrl(budget.cap - budget.total)} restantes`,
            missingPriceNote(budget.cardsMissingPrice.length),
          ]}
        />
      )}
      {value && (
        <DeckTotal
          className="lmde-total--value"
          amount={formatBrl(value.total)}
          state="neutral"
          label={`Valor total: ${formatBrl(value.total)}`}
          details={["Valor total do deck", "Este formato não tem limite de valor", missingPriceNote(value.cardsMissingPrice.length)]}
        />
      )}
    </div>
  );
}

import { useId } from "react";
import type { DeckValidation } from "../../lib/format/deck-validation";

export type DeckTotalsProps = Pick<DeckValidation, "budget" | "value" | "cardCount" | "deckCards">;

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
  /** The word after the figure ("cartas"); none for the value, whose "R$" says what it is. */
  unit?: string;
  /** ok: within the format's cap; over: above it; neutral: the format has no cap. */
  state: "ok" | "over" | "neutral";
  /** What hovering (or focusing) the figure shows: the share of the cap, what is left or over. */
  details: (string | undefined)[];
  /** The figure's accessible name. */
  label: string;
  className: string;
}

function DeckTotal({ amount, unit, state, details, label, className }: DeckTotalProps) {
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
      {unit && <span className="lmde-total__unit">{unit}</span>}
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
 * The deck's value and card total, in the bar beside card search. Each is
 * colored by whether it fits the format's cap (green within, red above);
 * a format with no cap shows a plain total. The share of the cap, and what
 * is left or over, show on hover or focus.
 */
export function DeckTotals({ budget, value, cardCount, deckCards }: DeckTotalsProps) {
  return (
    <div className="lmde-totals" aria-label="Totais do deck" role="group">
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
      {cardCount && (
        <DeckTotal
          className="lmde-total--count"
          amount={String(cardCount.total)}
          unit={cardCount.total === 1 ? "carta" : "cartas"}
          state={cardCount.isOverCap ? "over" : "ok"}
          label={`${cardCount.total} de ${cardCount.cap} cartas`}
          details={[
            `${percent(cardCount.total, cardCount.cap)} do limite de ${cardCount.cap} cartas`,
            cardCount.isOverCap
              ? `${cardCount.overAmount} acima do limite`
              : `${cardCount.cap - cardCount.total} restantes`,
          ]}
        />
      )}
      {deckCards !== undefined && (
        <DeckTotal
          className="lmde-total--count"
          amount={String(deckCards)}
          unit={deckCards === 1 ? "carta" : "cartas"}
          state="neutral"
          label={`${deckCards} ${deckCards === 1 ? "carta" : "cartas"}`}
          details={["Cartas no deck", "Este formato não tem limite de cartas"]}
        />
      )}
    </div>
  );
}

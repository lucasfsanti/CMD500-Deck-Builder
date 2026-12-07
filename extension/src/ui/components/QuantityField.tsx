import { useEffect, useRef, useState } from "react";
import type { DeckCard } from "../../lib/deck/types";

export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 99;

export interface QuantityFieldProps {
  card: DeckCard;
  /** Display name, for the field's accessible label. */
  name: string;
  /** Omitted: the quantity shows but can't be edited (the commander slots). */
  onQuantityChange?: (cardId: string, quantity: number) => void;
}

/**
 * The card's quantity, left of its name, in every format (Moxfield-style):
 * plain text until the row is hovered or the field focused, when it shows
 * as an editable box. The typed value applies on Enter or when the field
 * loses focus, kept between 1 and 99; anything else puts the old value back.
 * Removing a card is the menu's "Excluir", not a 0 here.
 */
export function QuantityField({ card, name, onQuantityChange }: QuantityFieldProps) {
  const [draft, setDraft] = useState(String(card.quantity));
  useEffect(() => setDraft(String(card.quantity)), [card.quantity]);
  // Escape blurs the field without applying what was typed.
  const cancelled = useRef(false);

  function commit() {
    if (cancelled.current) {
      cancelled.current = false;
      setDraft(String(card.quantity));
      return;
    }
    const parsed = Number.parseInt(draft, 10);
    if (Number.isNaN(parsed)) {
      setDraft(String(card.quantity));
      return;
    }
    const next = Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, parsed));
    setDraft(String(next));
    if (next !== card.quantity) onQuantityChange?.(card.id, next);
  }

  function stop(e: { stopPropagation: () => void }) {
    e.stopPropagation();
  }

  if (!onQuantityChange) {
    return (
      <span className="c500-qty c500-qty--static" aria-label={`quantidade de ${name}`}>
        {card.quantity}
      </span>
    );
  }

  return (
    <input
      type="text"
      inputMode="numeric"
      className="c500-qty"
      value={draft}
      size={2}
      maxLength={2}
      title={`Quantidade entre ${MIN_QUANTITY} e ${MAX_QUANTITY}`}
      aria-label={`quantidade de ${name}`}
      onPointerDown={stop}
      onClick={stop}
      onChange={(e) => setDraft(e.target.value.replace(/\D/g, ""))}
      onBlur={commit}
      onKeyDown={(e) => {
        e.stopPropagation();
        // Leaving the field applies the value (onBlur).
        if (e.key === "Enter") {
          e.currentTarget.blur();
        } else if (e.key === "Escape") {
          cancelled.current = true;
          e.currentTarget.blur();
        }
      }}
    />
  );
}

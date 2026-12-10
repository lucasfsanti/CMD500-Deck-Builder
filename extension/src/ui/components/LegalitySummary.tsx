import { useEffect, useId, useRef, useState } from "react";
import type { LegalityResult } from "../../lib/legality/check-legality";
import { commander500DuelBanlistAsOf } from "../../lib/banlist/commander-500-duel";
import type { FormatRules } from "../../lib/format/formats";
import type { DeckCard } from "../../lib/deck/types";
import { displayName, type NameLanguage } from "../../lib/deck/display-name";

export interface LegalitySummaryProps {
  legality: LegalityResult;
  format: FormatRules;
  /** The deck's cards, to name the illegal ones. */
  cards: DeckCard[];
  nameLanguage: NameLanguage;
}

interface Summary {
  state: "ok" | "illegal" | "unknown" | "unchecked";
  /** The chip's short label, in the deck bar. */
  short: string;
  /** The full sentence, at the top of the details. */
  full: string;
}

function summarize(legality: LegalityResult): Summary {
  if (legality.status === "unchecked") {
    return { state: "unchecked", short: "Não verificada", full: "Legalidade não verificada neste formato" };
  }
  if (legality.status === "unknown") {
    return {
      state: "unknown",
      short: "Indisponível",
      full: "Não foi possível verificar a legalidade — o Scryfall está inacessível",
    };
  }
  const count = legality.illegalCardIds.size;
  if (count === 0) return { state: "ok", short: "Legal", full: "Nenhuma carta ilegal" };
  const noun = count === 1 ? "carta ilegal" : "cartas ilegais";
  return { state: "illegal", short: `${count} ${count === 1 ? "ilegal" : "ilegais"}`, full: `${count} ${noun}` };
}

/**
 * The deck's legality, in the deck bar: a short chip ("Legal", "2 ilegais")
 * that opens its details on a click — the full verdict, the illegal cards
 * by name and, in Duel Commander 500, the bundled banlist's "as of" date
 * (card-data-service requires showing it with the legality results). The
 * details close on Esc or a click outside them.
 */
export function LegalitySummary({ legality, format, cards, nameLanguage }: LegalitySummaryProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const summary = summarize(legality);
  const showAsOf = format.legality.kind === "duel500-banlist" && (summary.state === "ok" || summary.state === "illegal");
  const illegalCards = cards.filter((c) => legality.illegalCardIds.has(c.id));

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      const root = rootRef.current;
      if (root && event.composedPath().includes(root)) return;
      setOpen(false);
    }
    window.addEventListener("pointerdown", onPointerDown, true);
    return () => window.removeEventListener("pointerdown", onPointerDown, true);
  }, [open]);

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    }
  }

  return (
    <div className="lmde-legality" ref={rootRef} onKeyDown={open ? onKeyDown : undefined}>
      <button
        ref={buttonRef}
        type="button"
        className={`lmde-legality__chip lmde-legality--${summary.state}`}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={`Legalidade: ${summary.full}`}
        title={summary.full}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="lmde-legality__dot" aria-hidden="true" />
        <span className="lmde-legality__short">{summary.short}</span>
      </button>
      {open && (
        <div className="lmde-legality__panel" id={panelId} role="dialog" aria-label="Legalidade do deck">
          <span className="lmde-legality__verdict">{summary.full}</span>
          {illegalCards.length > 0 && (
            <ul className="lmde-legality__cards">
              {illegalCards.map((card) => (
                <li key={card.id}>{displayName(card, nameLanguage)}</li>
              ))}
            </ul>
          )}
          <span className="lmde-legality__format">Formato: {format.label}</span>
          {showAsOf && (
            <span className="lmde-legality__as-of">Lista de banidos do Duel atualizada em {commander500DuelBanlistAsOf}</span>
          )}
        </div>
      )}
    </div>
  );
}

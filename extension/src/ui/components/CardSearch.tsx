import { useId, useState } from "react";
import { MIN_SEARCH_CHARS, useCardSearch, type SearchFn } from "../../deckbuilder/use-card-search";
import { normalizeSearchQuery, type CardSearchResult } from "../../lib/ligamagic/card-search";
import type { RequestGate } from "../../lib/ligamagic/request-gate";
import type { AddCardOutcome } from "../../lib/organizer/deck-state";
import { ZONES, type DeckCard, type Zone } from "../../lib/deck/types";
import { ZONE_LABELS } from "./ZoneSection";

export interface CardSearchProps {
  /** Shows LigaMagic's page, so the user can resolve a challenge there. */
  onShowOriginal(): void;
  /** Adds a result to a zone; the outcome's kind drives the feedback line. */
  onAdd?(result: CardSearchResult, zone: Zone): AddCardOutcome["kind"];
  /** The page's shared blocked state, also used by price lookups. */
  gate?: RequestGate;
  /** Injected in tests; defaults to LigaMagic's search. */
  search?: SearchFn;
  /** The deck's cards, to show where a result already is and how many. */
  deckCards?: DeckCard[];
}

const same = (a: string | undefined, b: string | undefined) =>
  a !== undefined && b !== undefined && a.trim().toLowerCase() === b.trim().toLowerCase();

/**
 * How many copies of a search result the deck already holds, per zone, in
 * zone order. Matched by name, the way adding it would be (the English name,
 * or LigaMagic's Portuguese name).
 */
export function deckPresence(result: CardSearchResult, cards: DeckCard[]): { zone: Zone; quantity: number }[] {
  const english = result.nameSecondary ?? result.namePrimary;
  const matches = cards.filter(
    (c) => same(c.name, english) || same(c.name, result.namePrimary) || same(c.pageNamePt, result.namePrimary),
  );
  return ZONES.map((zone) => ({
    zone,
    quantity: matches.filter((c) => c.zone === zone).reduce((sum, c) => sum + c.quantity, 0),
  })).filter((p) => p.quantity > 0);
}

const FEEDBACK: Record<AddCardOutcome["kind"], (name: string, zone: Zone) => string> = {
  added: (name, zone) => `${name} adicionada em ${ZONE_LABELS[zone]}.`,
  duplicate: (name) => `${name} já está no deck.`,
  rejected: (_name, zone) => `${ZONE_LABELS[zone]} já está ocupado.`,
};

/**
 * The header's card search (card-search spec). Rendered only on decks
 * LigaMagic lets the user edit, so the hook, and any request, exists only
 * there.
 */
export function CardSearch({ onShowOriginal, onAdd, gate, search, deckCards = [] }: CardSearchProps) {
  const { query, state, setQuery, releaseBlock } = useCardSearch(search, gate);
  const listId = useId();
  const [zones, setZones] = useState<Record<number, Zone>>({});
  const [feedback, setFeedback] = useState<{ kind: AddCardOutcome["kind"]; text: string } | undefined>();
  const showPanel = state.status === "blocked" || normalizeSearchQuery(query).length >= MIN_SEARCH_CHARS;

  function add(result: CardSearchResult) {
    if (!onAdd) return;
    const zone = zones[result.cardId] ?? "mainDeck";
    const kind = onAdd(result, zone);
    setFeedback({ kind, text: FEEDBACK[kind](result.nameSecondary ?? result.namePrimary, zone) });
  }

  return (
    <div className="c500-search" role="search">
      <input
        type="search"
        className="c500-search__input"
        aria-label="Procure e adicione cartas ao deck"
        placeholder="Procure e adicione cartas ao deck"
        autoComplete="off"
        spellCheck={false}
        value={query}
        aria-controls={showPanel ? listId : undefined}
        onChange={(e) => {
          setFeedback(undefined);
          setQuery(e.target.value);
        }}
      />
      {showPanel && (
        <div className="c500-search__panel" id={listId} aria-live="polite">
          {state.status === "loading" && <p className="c500-search__message">Buscando…</p>}
          {state.status === "unavailable" && (
            <p className="c500-search__message c500-search__message--warning">busca indisponível</p>
          )}
          {state.status === "blocked" && (
            <div className="c500-search__message c500-search__message--warning">
              <p>O LigaMagic interrompeu a busca ou pediu uma verificação. Resolva na página original e digite de novo para voltar a buscar.</p>
              <button
                type="button"
                className="c500-search__show-original"
                onClick={() => {
                  releaseBlock();
                  onShowOriginal();
                }}
              >
                Ver página original
              </button>
            </div>
          )}
          {state.status === "results" && state.results.length === 0 && (
            <p className="c500-search__message">nenhuma carta encontrada</p>
          )}
          {state.status === "results" && state.results.length > 0 && (
            <ul className="c500-search__results" aria-label="Resultados da busca">
              {state.results.map((result) => {
                const name = result.nameSecondary ?? result.namePrimary;
                const presence = deckPresence(result, deckCards);
                return (
                  <li key={result.cardId} className="c500-search__result">
                    <span className="c500-search__names">
                      <span className="c500-search__name">{result.namePrimary}</span>
                      {result.nameSecondary && <span className="c500-search__name-secondary">{result.nameSecondary}</span>}
                      {presence.length > 0 && (
                        <span className="c500-search__presence">
                          {presence.map((p) => (
                            <span key={p.zone} className="c500-search__in-deck">
                              {p.quantity}× no {ZONE_LABELS[p.zone]}
                            </span>
                          ))}
                        </span>
                      )}
                    </span>
                    {onAdd && (
                      <span className="c500-search__add">
                        <select
                          className="c500-search__zone"
                          aria-label={`Zona para ${name}`}
                          value={zones[result.cardId] ?? "mainDeck"}
                          onChange={(e) => setZones((prev) => ({ ...prev, [result.cardId]: e.target.value as Zone }))}
                        >
                          {ZONES.map((zone) => (
                            <option key={zone} value={zone}>
                              {ZONE_LABELS[zone]}
                            </option>
                          ))}
                        </select>
                        <button type="button" className="c500-search__add-button" aria-label={`Adicionar ${name}`} onClick={() => add(result)}>
                          Adicionar
                        </button>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
          {feedback && (
            <p className={`c500-search__feedback c500-search__feedback--${feedback.kind}`} role="status">
              {feedback.text}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

import { useEffect, useId, useRef, useState } from "react";
import { MIN_SEARCH_CHARS, useCardSearch, type SearchFn } from "../../deckbuilder/use-card-search";
import { normalizeSearchQuery, type CardSearchResult } from "../../lib/ligamagic/card-search";
import type { BlockReason, RequestGate } from "../../lib/ligamagic/request-gate";
import type { AddCardOutcome } from "../../lib/organizer/deck-state";
import { ZONES, type DeckCard, type EnrichmentResult, type Zone } from "../../lib/deck/types";
import { defaultOpenPage } from "./card-actions";
import { ManaCostIcons } from "./ManaCostIcons";
import { PHONE_LAYOUT_QUERY, useCompactLayout } from "../use-compact-layout";
import { ZONE_LABELS } from "./ZoneSection";

export interface CardSearchProps {
  /**
   * Opens a verification's address in a new tab (on the Android app, a
   * screen over the deck), where the user can resolve it. Injected in tests.
   */
  openPage?(url: string): void;
  /** Adds a result to a zone; the outcome's kind drives the feedback line. */
  onAdd?(result: CardSearchResult, zone: Zone): AddCardOutcome["kind"];
  /** The page's shared blocked state, also used by price lookups. */
  gate?: RequestGate;
  /** Injected in tests; defaults to LigaMagic's search. */
  search?: SearchFn;
  /** The deck's cards, to show where a result already is and how many. */
  deckCards?: DeckCard[];
  /**
   * Scryfall's batched card lookup (the background client's), for each
   * result's mana cost. Without it, results show no cost.
   */
  lookupCards?(names: string[]): Promise<Record<string, EnrichmentResult>>;
}

/**
 * The name to look a result up on Scryfall by: its English name without
 * LigaMagic's variant suffix ("Counterspell (#7010)" → "Counterspell").
 */
export function scryfallLookupName(result: CardSearchResult): string {
  return (result.nameSecondary ?? result.namePrimary).replace(/\s*\([^)]*\)\s*$/, "").trim();
}

/** A card's mana-cost symbol groups: one per face when faces have their own cost. */
function costGroups(lookup: EnrichmentResult | undefined): string[][] | undefined {
  if (lookup?.status !== "ok") return undefined;
  const card = lookup.card;
  return card.faceManaCosts ?? (card.manaCost ? [card.manaCost] : undefined);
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

/** A magnifier, at the search field's left. */
export function SearchIcon() {
  return (
    <svg className="lmde-search__icon" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="6" cy="6" r="4.25" />
      <path d="M9.25 9.25L12.5 12.5" />
    </svg>
  );
}

const BLOCKED_TEXT: Record<BlockReason["kind"], string> = {
  challenge: "O LigaMagic pediu uma verificação antes de continuar. Abra a verificação, resolva-a e volte aqui para tentar de novo.",
  "rate-limited": "O LigaMagic pediu uma pausa: foram muitos pedidos seguidos. Espere um pouco e tente de novo.",
  error: "Não foi possível falar com o LigaMagic (sem conexão, fora do ar ou pedido recusado). Espere um pouco e tente de novo.",
};

/**
 * Why searching stopped, and what to do: a verification opens where it can
 * be resolved; every block ends with the user's own "tentar de novo", which
 * repeats the last search and the prices the block stopped.
 */
function BlockedMessage({ reason, openPage, onRetry }: { reason: BlockReason; openPage(url: string): void; onRetry(): void }) {
  return (
    <div className="lmde-search__message lmde-search__message--warning" data-block={reason.kind}>
      <p>{BLOCKED_TEXT[reason.kind]}</p>
      <p className="lmde-search__note">Até lá, a busca e os preços das cartas adicionadas ficam pausados.</p>
      <div className="lmde-search__actions">
        {reason.kind === "challenge" && (
          <button type="button" className="lmde-search__action" onClick={() => openPage(reason.url)}>
            Abrir verificação
          </button>
        )}
        <button type="button" className="lmde-search__action" onClick={onRetry}>
          {reason.kind === "challenge" ? "Já resolvi, tentar de novo" : "Tentar de novo"}
        </button>
      </div>
    </div>
  );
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
export function CardSearch({ openPage = defaultOpenPage, onAdd, gate, search, deckCards = [], lookupCards }: CardSearchProps) {
  const { query, state, setQuery, retry } = useCardSearch(search, gate);
  // On phones the field shares its row with "Filtros" and "Exibição": a shorter placeholder.
  const phone = useCompactLayout(PHONE_LAYOUT_QUERY);
  const listId = useId();
  const [zones, setZones] = useState<Record<number, Zone>>({});
  const [feedback, setFeedback] = useState<{ kind: AddCardOutcome["kind"]; text: string } | undefined>();
  // The results close on a click anywhere outside the search and reopen,
  // with the same query, when the field is focused or typed in again.
  const [open, setOpen] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const hasPanel = state.status === "blocked" || normalizeSearchQuery(query).length >= MIN_SEARCH_CHARS;
  const showPanel = open && hasPanel;

  // Each result's mana cost, from one batched Scryfall lookup per result
  // list (cached by the background). Absent until it answers, or on failure.
  const [costs, setCosts] = useState<Record<string, EnrichmentResult>>({});
  const results = state.status === "results" ? state.results : undefined;
  useEffect(() => {
    if (!lookupCards || !results || results.length === 0) return;
    const names = [...new Set(results.map(scryfallLookupName))].filter((name) => !(name in costs));
    if (names.length === 0) return;
    let current = true;
    lookupCards(names)
      .then((found) => {
        if (current) setCosts((prev) => ({ ...prev, ...found }));
      })
      .catch(() => {});
    return () => {
      current = false;
    };
    // `costs` is left out on purpose: it is read only to skip names already
    // looked up, and adding it would re-run the effect after every answer.
  }, [results, lookupCards]);

  useEffect(() => {
    if (!showPanel) return;
    function onPointerDown(event: PointerEvent) {
      // composedPath, not target: the search lives in a shadow root.
      const root = rootRef.current;
      if (root && event.composedPath().includes(root)) return;
      setOpen(false);
    }
    window.addEventListener("pointerdown", onPointerDown, true);
    return () => window.removeEventListener("pointerdown", onPointerDown, true);
  }, [showPanel]);

  function add(result: CardSearchResult) {
    if (!onAdd) return;
    const zone = zones[result.cardId] ?? "mainDeck";
    const kind = onAdd(result, zone);
    setFeedback({ kind, text: FEEDBACK[kind](result.nameSecondary ?? result.namePrimary, zone) });
  }

  return (
    <div className="lmde-search" role="search" ref={rootRef}>
      <span className="lmde-search__field">
        <SearchIcon />
        <input
          type="search"
          className="lmde-search__input"
          aria-label="Procure e adicione cartas ao deck"
          placeholder={phone ? "Adicionar" : "Procure e adicione cartas ao deck"}
          autoComplete="off"
          spellCheck={false}
          value={query}
          aria-controls={showPanel ? listId : undefined}
          aria-expanded={hasPanel ? showPanel : undefined}
          onFocus={() => setOpen(true)}
          onPointerDown={() => setOpen(true)}
          onChange={(e) => {
            setOpen(true);
            setFeedback(undefined);
            setQuery(e.target.value);
          }}
        />
      </span>
      {showPanel && (
        <div className="lmde-search__panel" id={listId} aria-live="polite">
          {state.status === "loading" && <p className="lmde-search__message">Buscando…</p>}
          {state.status === "unavailable" && (
            <p className="lmde-search__message lmde-search__message--warning">
              busca indisponível: o LigaMagic respondeu de um jeito que a extensão não reconhece.
            </p>
          )}
          {state.status === "blocked" && <BlockedMessage reason={state.reason} openPage={openPage} onRetry={retry} />}
          {state.status === "results" && state.results.length === 0 && (
            <p className="lmde-search__message">nenhuma carta encontrada</p>
          )}
          {state.status === "results" && state.results.length > 0 && (
            <ul className="lmde-search__results" aria-label="Resultados da busca">
              {state.results.map((result) => {
                const name = result.nameSecondary ?? result.namePrimary;
                const presence = deckPresence(result, deckCards);
                const cost = costGroups(costs[scryfallLookupName(result)]);
                return (
                  <li key={result.cardId} className="lmde-search__result">
                    <span className="lmde-search__names">
                      <span className="lmde-search__title">
                        <span className="lmde-search__name">{result.namePrimary}</span>
                        {cost && <ManaCostIcons symbolGroups={cost} />}
                      </span>
                      {result.nameSecondary && <span className="lmde-search__name-secondary">{result.nameSecondary}</span>}
                      {presence.length > 0 && (
                        <span className="lmde-search__presence">
                          {presence.map((p) => (
                            <span key={p.zone} className="lmde-search__in-deck">
                              {p.quantity}× no {ZONE_LABELS[p.zone]}
                            </span>
                          ))}
                        </span>
                      )}
                    </span>
                    {onAdd && (
                      <span className="lmde-search__add">
                        <select
                          className="lmde-search__zone"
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
                        <button type="button" className="lmde-search__add-button" aria-label={`Adicionar ${name}`} onClick={() => add(result)}>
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
            <p className={`lmde-search__feedback lmde-search__feedback--${feedback.kind}`} role="status">
              {feedback.text}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

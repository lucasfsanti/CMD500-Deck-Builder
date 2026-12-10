import { useEffect, useRef, useState } from "react";
import {
  addCard as addCardInState,
  moveCard as moveCardInState,
  setCardQuantity,
  setCardPrice,
  removeCard as removeCardInState,
  reorderWithinGroup as reorderWithinGroupInState,
  clearCustomOrder as clearCustomOrderInState,
  type AddCardOutcome,
} from "../lib/organizer/deck-state";
import type { DeckCard, GroupingAxis, Zone } from "../lib/deck/types";
import type { CardSearchResult } from "../lib/ligamagic/card-search";
import { COMMANDER_500, type FormatRules } from "../lib/format/formats";
import { lookupDemoCard } from "./demo-search";
import { buildMockDeck } from "./mock-deck";

/** How long the demo's simulated save takes. */
export const DEMO_SAVE_MS = 600;

/**
 * Same read/write surface as `useDeck` (extension/src/deckbuilder/use-deck.ts),
 * but seeded from the static offline mock decklist instead of a relayed
 * LigaMagic capture — this is what makes the GitHub Pages demo interactive
 * (drag-and-drop, quantity/price edits, adding cards, saving) without any
 * chrome.* API or network. Adding and saving are simulated: a search finds
 * a short fixed list of cards, and "Salvar" stores nothing.
 */
export function useDemoDeck() {
  const [cards, setCards] = useState<DeckCard[]>(() => buildMockDeck());
  // The demo deck is a Commander 500 deck.
  const format: FormatRules = COMMANDER_500;
  const [zoneError, setZoneError] = useState<{ zone: Zone; message: string } | undefined>();
  const [isDirty, setIsDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string | undefined>();
  const addedCount = useRef(0);
  const saveTimer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(saveTimer.current), []);

  function edited() {
    setIsDirty(true);
    setSaveNotice(undefined);
  }

  function moveCard(cardId: string, toZone: Zone) {
    const result = moveCardInState(cards, cardId, toZone);
    if (result.error) {
      setZoneError({ zone: toZone, message: result.error });
      return;
    }
    setZoneError(undefined);
    edited();
    setCards(result.cards);
  }

  function setQuantity(cardId: string, quantity: number) {
    edited();
    setCards((prev) => setCardQuantity(prev, cardId, quantity));
  }

  function setPrice(cardId: string, price: number | undefined) {
    edited();
    setCards((prev) => setCardPrice(prev, cardId, price));
  }

  function removeCard(cardId: string) {
    edited();
    setCards((prev) => removeCardInState(prev, cardId));
  }

  function reorderWithinGroup(groupingAxis: GroupingAxis, groupKey: string, orderedCardIds: string[]) {
    edited();
    setCards((prev) => reorderWithinGroupInState(prev, groupingAxis, groupKey, orderedCardIds));
  }

  function clearCustomOrder() {
    edited();
    setCards((prev) => clearCustomOrderInState(prev));
  }

  /** Adds a search result to a zone, with the search's captured Scryfall data. */
  function addCard(result: CardSearchResult, zone: Zone): AddCardOutcome["kind"] {
    addedCount.current += 1;
    const card: DeckCard = {
      id: `added-${Date.now()}-${addedCount.current}`,
      name: result.nameSecondary ?? result.namePrimary,
      quantity: 1,
      zone: "mainDeck",
      pageLowestPrice: undefined,
      pageImageUrl: undefined,
      pageManaCostSymbols: undefined,
      pageNamePt: undefined,
      enrichment: undefined,
      enrichmentStatus: "not-found",
    };
    const found = lookupDemoCard(card.name);
    if (found.status === "ok") {
      card.enrichment = found.card;
      card.enrichmentStatus = "ok";
      card.pageManaCostSymbols = found.card.manaCost;
    }
    const outcome = addCardInState(cards, card, zone, format.singleton);
    if (outcome.kind !== "added") {
      setZoneError({ zone, message: outcome.message });
      return outcome.kind;
    }
    edited();
    setZoneError(undefined);
    setCards(outcome.cards);

    return outcome.kind;
  }

  /** The demo's "Salvar", simulated: a moment of "Salvando…", then the deck counts as saved. Nothing is stored. */
  function save() {
    setSaving(true);
    saveTimer.current = setTimeout(() => {
      setSaving(false);
      setIsDirty(false);
      setSaveNotice("Deck salvo (simulação)");
    }, DEMO_SAVE_MS);
  }

  return {
    cards,
    pageStatus: "ok" as const,
    format,
    zoneError,
    isDirty,
    saving,
    saveNotice,
    moveCard,
    setQuantity,
    setPrice,
    removeCard,
    reorderWithinGroup,
    clearCustomOrder,
    addCard,
    save,
  };
}

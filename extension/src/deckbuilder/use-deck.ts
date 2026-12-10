import { useEffect, useMemo, useRef, useState } from "react";
import {
  moveCard as moveCardInState,
  setCardQuantity,
  setCardPrice,
  removeCard as removeCardInState,
  reorderWithinGroup as reorderWithinGroupInState,
  clearCustomOrder as clearCustomOrderInState,
  addCard as addCardInState,
  isDeckDirty,
  type AddCardOutcome,
} from "../lib/organizer/deck-state";
import {
  applyManualPrices,
  buildSaveLists,
  buildSaveListsWithCards,
  collectManualPrices,
  deletePendingSave,
  editorUrl,
  readPendingSave,
  writePendingSave,
  type PendingSave,
  type SaveLineCardIds,
  type SaveLists,
  type SaveStorage,
} from "../lib/ligamagic/save-handoff";
import {
  createHiddenFrame,
  preloadHiddenEditor,
  type HiddenSaveOutcome,
  type PreloadedEditor,
} from "../lib/ligamagic/hidden-editor-save";
import type { CardSearchResult } from "../lib/ligamagic/card-search";
import type { CardPriceLookup } from "../lib/ligamagic/card-price";
import { backgroundClient } from "../lib/messaging/client";
import type { CaptureResult } from "../lib/capture/deck-page-parser";
import type { NameLanguage } from "../lib/deck/display-name";
import type { CaptureSource } from "../lib/capture/capture-emitter";
import { isBasicLand, type CapturedCard, type DeckCard, type GroupingAxis, type Zone } from "../lib/deck/types";

export type PageReadStatus = "reading" | "ok" | "unrecognized-page" | "deck-unavailable";

/**
 * How long the deckbuilder waits for the first Scryfall lookup before showing
 * the deck anyway, with whatever it has (a slow or unreachable Scryfall).
 */
export const FIRST_ENRICHMENT_TIMEOUT_MS = 20_000;

export interface UseDeckOptions {
  /** Looks up an added card's price. Without it, added cards keep an unknown price. */
  priceLookup?: CardPriceLookup;
  /** The tab's sessionStorage, for the save hand-off. */
  saveStorage?: SaveStorage;
  /** Opens a URL in this tab; `location.assign` by default. */
  navigate?: (url: string) => void;
  /** Reloads this tab after a save; `location.reload` by default. */
  reload?: () => void;
  /**
   * Whether this deck can be saved: then LigaMagic's editor loads in a
   * hidden frame along with the deck, ready for "Salvar".
   */
  canSave?: boolean;
  /** Loads LigaMagic's editor ahead in a hidden frame on this document by default. */
  preloadEditor?: (editorUrl: string) => PreloadedEditor;
  /**
   * Runs the save in LigaMagic's editor without leaving the page
   * (save-without-leaving-deck). By default, through the preloaded editor
   * (or one loaded at that moment).
   */
  hiddenSave?: (input: { editorUrl: string; lists: SaveLists; lineCardIds: SaveLineCardIds }) => Promise<HiddenSaveOutcome>;
  /** The LigaMagic origin the editor URL is built on. */
  origin?: string;
  now?: () => number;
  /**
   * Whether the deck's format is singleton (all-ligamagic-formats). Default
   * true: a non-basic card is kept at one copy.
   */
  singleton?: boolean;
  /** How long to wait for the first enrichment; FIRST_ENRICHMENT_TIMEOUT_MS by default. */
  firstEnrichmentTimeoutMs?: number;
}

/** A save that didn't go through. */
export type SaveError = Exclude<HiddenSaveOutcome, { kind: "saved" }>;

function defaultPreloadEditor(url: string): PreloadedEditor {
  return preloadHiddenEditor(() => createHiddenFrame(document, url));
}

function defaultSaveStorage(): SaveStorage | undefined {
  try {
    return globalThis.sessionStorage;
  } catch {
    return undefined;
  }
}

/** The highest `added-<n>` id in use, so restored cards and new adds never share an id. */
function highestAddedId(cards: DeckCard[]): number {
  let highest = 0;
  for (const c of cards) {
    const n = /^added-(\d+)$/.exec(c.id)?.[1];
    if (n !== undefined) highest = Math.max(highest, Number(n));
  }
  return highest;
}

/**
 * The card a search result becomes: named by its English name, which drives
 * Scryfall enrichment and the price lookup, with LigaMagic's primary name
 * kept as the Portuguese display name. Its price starts unknown.
 */
function toAddedCard(result: CardSearchResult, id: string): DeckCard {
  const english = result.nameSecondary ?? result.namePrimary;
  return {
    id,
    name: english,
    quantity: 1,
    zone: "mainDeck",
    pageLowestPrice: undefined,
    pageImageUrl: undefined,
    pageManaCostSymbols: undefined,
    pageNamePt: result.nameSecondary ? result.namePrimary : undefined,
    enrichment: undefined,
    enrichmentStatus: "pending",
  };
}

/**
 * A singleton format allows one copy of a non-basic card, so its quantity is
 * 1 regardless of what the source LigaMagic page reports — applied here so it
 * holds on both first capture and any later re-sync. Other formats keep the
 * page's quantity (all-ligamagic-formats).
 */
function toDeckCard(captured: CapturedCard, singleton: boolean): DeckCard {
  const quantity = isBasicLand(captured.name) || !singleton ? captured.quantity : 1;
  return { ...captured, quantity, enrichment: undefined, enrichmentStatus: "pending" };
}

/**
 * A new capture of the same page (LigaMagic's scripts change the page as it
 * loads) keeps the Scryfall data its cards already have, by name, so the
 * deck doesn't fall back to "Outros" while the same lookup runs again.
 */
function carryOverEnrichment(fresh: DeckCard[], previous: DeckCard[]): DeckCard[] {
  const known = new Map<string, DeckCard>();
  for (const card of previous) {
    if (card.enrichmentStatus !== "pending") known.set(card.name.trim().toLowerCase(), card);
  }
  if (known.size === 0) return fresh;
  return fresh.map((card) => {
    const match = known.get(card.name.trim().toLowerCase());
    return match ? { ...card, enrichment: match.enrichment, enrichmentStatus: match.enrichmentStatus } : card;
  });
}

/**
 * The latest capture of this page, live: subscribes to the content script's
 * capture emitter, which replays the latest result to a late subscriber such
 * as the lazily loaded UI chunk.
 */
export function useCapture(captures: CaptureSource | undefined): CaptureResult | undefined {
  const [result, setResult] = useState<CaptureResult | undefined>(() => captures?.latest());
  useEffect(() => {
    if (!captures) return;
    return captures.subscribe(setResult);
  }, [captures]);
  return result;
}

/**
 * Owns the deckbuilder's live state for the page it runs on: reads captured
 * deck data from the page's capture emitter, enriches each card from the
 * background service worker, and exposes the organizer move/quantity
 * operations. The format comes from the deck as saved on LigaMagic
 * (ligamagic-native-chrome), not from here. Once the user makes a local
 * edit, further captures are no longer applied: the deckbuilder becomes the
 * working copy.
 */
export function useDeck(
  captures: CaptureSource | undefined,
  deckId: string | undefined,
  {
    priceLookup,
    saveStorage = defaultSaveStorage(),
    navigate = (url) => globalThis.location.assign(url),
    reload = () => globalThis.location.reload(),
    canSave = false,
    preloadEditor = defaultPreloadEditor,
    hiddenSave,
    origin = globalThis.location?.origin ?? "https://www.ligamagic.com.br",
    now = Date.now,
    singleton = true,
    firstEnrichmentTimeoutMs = FIRST_ENRICHMENT_TIMEOUT_MS,
  }: UseDeckOptions = {},
) {
  const [cards, setCards] = useState<DeckCard[]>([]);
  // The deck as last captured from LigaMagic; `cards` is the working copy.
  const [baseline, setBaseline] = useState<DeckCard[]>([]);
  const [saving, setSaving] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string | undefined>();
  const [saveError, setSaveError] = useState<SaveError | undefined>();
  // A save coming back to this page, read once.
  const returningSave = useRef<PendingSave | undefined | null>(null);
  if (returningSave.current === null) {
    const entry = deckId && saveStorage ? readPendingSave(saveStorage, deckId) : undefined;
    returningSave.current = entry && entry.status !== "pending" ? entry : undefined;
  }
  const [zoneError, setZoneError] = useState<{ zone: Zone; message: string } | undefined>();
  const hasLocalEdits = useRef(false);
  const enriching = useRef(new Set<string>());
  const addedCount = useRef(0);
  // Ids of added cards whose price lookup a block stopped.
  const stoppedPrices = useRef(new Set<string>());
  const cardsRef = useRef(cards);
  cardsRef.current = cards;

  const captured = useCapture(captures);
  const pageStatus: PageReadStatus = !captured ? "reading" : captured.status;
  // The page's own name language, followed even after local edits.
  const nameLanguage: NameLanguage = (captured?.status === "ok" && captured.nameLanguage) || "pt";

  useEffect(() => {
    if (!captured || captured.status !== "ok") return;
    if (hasLocalEdits.current) return;
    const fresh = captured.cards.map((card) => toDeckCard(card, singleton));
    setBaseline(fresh);

    const returning = returningSave.current;
    if (returning && deckId && saveStorage) {
      returningSave.current = undefined;
      deletePendingSave(saveStorage, deckId);
      if (returning.status === "submitted") {
        // Saved: LigaMagic's deck is now both baseline and working copy, with
        // the typed prices carried over by name.
        setCards(applyManualPrices(fresh, returning.manualPrices));
        setSaveNotice("Deck salvo no LigaMagic");
        return;
      }
      // Rejected: back to the user's unsaved working copy, still dirty.
      hasLocalEdits.current = true;
      addedCount.current = Math.max(addedCount.current, highestAddedId(returning.workingCopy));
      setCards(returning.workingCopy);
      return;
    }
    setCards((previous) => carryOverEnrichment(fresh, previous));
  }, [captured, deckId, saveStorage, singleton]);

  // The deck shows once its cards have their Scryfall data (type, color, mana
  // value), so it never first appears with every card under "Outros" and
  // then regroups; or once the wait runs out. After that it stays shown: a
  // card added later is enriched in place.
  const [ready, setReady] = useState(false);
  const enrichmentSettled = pageStatus === "ok" && cards.every((c) => c.enrichmentStatus !== "pending");
  const deckCaptured = pageStatus === "ok" && (cards.length > 0 || (captured?.status === "ok" && captured.cards.length === 0));
  useEffect(() => {
    if (!ready && deckCaptured && enrichmentSettled) setReady(true);
  }, [ready, deckCaptured, enrichmentSettled]);
  useEffect(() => {
    if (ready || pageStatus !== "ok") return;
    const timer = setTimeout(() => setReady(true), firstEnrichmentTimeoutMs);
    return () => clearTimeout(timer);
  }, [ready, pageStatus, firstEnrichmentTimeoutMs]);

  // LigaMagic's editor, loading in a hidden frame right after the deck has
  // loaded (so it doesn't compete with the deck's own loading), so
  // "Salvar" only fills and sends its form.
  const editorRef = useRef<PreloadedEditor | undefined>(undefined);
  const preloadEditorRef = useRef(preloadEditor);
  preloadEditorRef.current = preloadEditor;
  useEffect(() => {
    if (!ready || !canSave || !deckId || hiddenSave) return;
    const editor = preloadEditorRef.current(editorUrl(origin, deckId));
    editorRef.current = editor;
    return () => {
      editor.dispose();
      if (editorRef.current === editor) editorRef.current = undefined;
    };
  }, [ready, canSave, deckId, origin, hiddenSave]);

  const isDirty = useMemo(() => isDeckDirty(baseline, cards), [baseline, cards]);

  // The browser's leave-page confirmation while edits are unsaved, except
  // during a save the user started. Read through refs so the check holds the
  // instant a save navigates, before React re-renders.
  const dirtyRef = useRef(isDirty);
  dirtyRef.current = isDirty;
  const savingRef = useRef(false);
  useEffect(() => {
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!dirtyRef.current || savingRef.current) return;
      event.preventDefault();
      event.returnValue = "";
    };
    globalThis.addEventListener?.("beforeunload", onBeforeUnload);
    return () => globalThis.removeEventListener?.("beforeunload", onBeforeUnload);
  }, []);

  function pendingEntry(lists: SaveLists, status: PendingSave["status"]): PendingSave {
    return { createdAt: now(), status, lists, workingCopy: cards, manualPrices: collectManualPrices(cards) };
  }

  /**
   * "Salvar" (save-without-leaving-deck): fills and sends the form of
   * LigaMagic's editor, preloaded in a hidden frame. Saved → reloads this page through the `submitted` hand-off, which
   * shows the deck as LigaMagic now has it. Otherwise the edits stay and
   * `saveError` says why. Returns false when it can't start.
   */
  function startSave(): boolean {
    if (!deckId || savingRef.current) return false;
    const { lists, lineCardIds } = buildSaveListsWithCards(cards);
    savingRef.current = true;
    setSaving(true);
    setSaveNotice(undefined);
    setSaveError(undefined);
    const url = editorUrl(origin, deckId);
    let run: Promise<HiddenSaveOutcome>;
    if (hiddenSave) run = hiddenSave({ editorUrl: url, lists, lineCardIds });
    else if (editorRef.current) run = editorRef.current.save({ lists, lineCardIds });
    else {
      // Nothing preloaded: load the editor now, for this save only.
      const editor = preloadEditorRef.current(url);
      run = editor.save({ lists, lineCardIds }).finally(() => editor.dispose());
    }
    void run
      .catch((): HiddenSaveOutcome => ({ kind: "unavailable", reason: "no-editor" }))
      .then((outcome) => {
        if (outcome.kind === "saved") {
          try {
            if (saveStorage) writePendingSave(saveStorage, deckId, pendingEntry(lists, "submitted"));
          } catch {
            // Without the hand-off the reload still shows the saved deck, only without the notice.
          }
          reload();
          return;
        }
        savingRef.current = false;
        setSaving(false);
        setSaveError(outcome);
      });
    return true;
  }

  /**
   * "Abrir no editor do LigaMagic": today's save through LigaMagic's editor
   * page in this tab, the fallback when the hidden
   * editor can't be used. Returns false when it can't.
   */
  function openEditorSave(): boolean {
    if (!deckId || !saveStorage || savingRef.current) return false;
    try {
      writePendingSave(saveStorage, deckId, pendingEntry(buildSaveLists(cards), "pending"));
    } catch {
      return false;
    }
    savingRef.current = true;
    setSaving(true);
    setSaveNotice(undefined);
    setSaveError(undefined);
    navigate(editorUrl(origin, deckId));
    return true;
  }

  function dismissSaveError() {
    setSaveError(undefined);
  }

  const flaggedCardIds = useMemo(
    () => new Set(saveError?.kind === "rejected" ? saveError.errors.lines.flatMap((l) => (l.cardId ? [l.cardId] : [])) : []),
    [saveError],
  );

  /** An edit: the deck is now the working copy, and an old save error no longer describes it. */
  function edited() {
    hasLocalEdits.current = true;
    setSaveError(undefined);
  }

  // Requests every pending card's enrichment in one batched call (the
  // Scryfall client chunks internally), rather than a fixed-concurrency
  // streaming loop — a full deck resolves in a handful of requests instead
  // of one per card.
  useEffect(() => {
    const pending = cards.filter(
      (c) => c.enrichmentStatus === "pending" && !enriching.current.has(c.id),
    );
    if (pending.length === 0) return;

    for (const card of pending) enriching.current.add(card.id);

    backgroundClient
      .lookupCards(pending.map((c) => c.name))
      .then((resultsByName) => {
        setCards((prev) =>
          prev.map((c) => {
            const result = resultsByName[c.name];
            if (!result) return c;
            return {
              ...c,
              enrichment: result.status === "ok" ? result.card : undefined,
              enrichmentStatus: result.status,
            };
          }),
        );
      })
      .finally(() => {
        for (const card of pending) enriching.current.delete(card.id);
      });
  }, [cards]);

  function moveCard(cardId: string, toZone: Zone) {
    edited();
    setSaveNotice(undefined);
    const result = moveCardInState(cards, cardId, toZone);
    if (result.error) {
      setZoneError({ zone: toZone, message: result.error });
      return;
    }
    setZoneError(undefined);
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

  /**
   * Adds a search result to a zone,
   * through the organizer's zone rules, then looks up its price once. The
   * outcome's kind tells the caller whether it was added.
   */
  function addCard(result: CardSearchResult, zone: Zone): AddCardOutcome["kind"] {
    addedCount.current += 1;
    const outcome = addCardInState(cards, toAddedCard(result, `added-${addedCount.current}`), zone, singleton);
    if (outcome.kind !== "added") {
      setZoneError({ zone, message: outcome.message });
      return outcome.kind;
    }
    edited();
    setZoneError(undefined);
    setCards(outcome.cards);

    const added = outcome.cards.find((c) => c.id === outcome.cardId);
    if (added && added.pageLowestPrice === undefined && !isBasicLand(added.name)) lookUpPrice(added);
    return outcome.kind;
  }

  /**
   * Looks up an added card's price. A lookup a block stopped (or that wasn't
   * sent because of one) is remembered and sent again when the user retries.
   */
  function lookUpPrice(card: DeckCard) {
    if (!priceLookup) return;
    void priceLookup.lookup(card.name).then((lookup) => {
      if (lookup.kind === "stopped" || lookup.kind === "blocked") {
        stoppedPrices.current.add(card.id);
        return;
      }
      stoppedPrices.current.delete(card.id);
      if (lookup.kind !== "ok" || lookup.price === undefined) return;
      const price = lookup.price;
      // A price the user typed meanwhile wins.
      setCards((prev) => prev.map((c) => (c.id === card.id && c.pageLowestPrice === undefined ? { ...c, pageLowestPrice: price } : c)));
    });
  }
  const lookUpPriceRef = useRef(lookUpPrice);
  lookUpPriceRef.current = lookUpPrice;

  // The user's "tentar de novo" after a block: the prices it stopped are
  // looked up again, for the cards still in the deck without one.
  useEffect(() => {
    if (!priceLookup) return;
    return priceLookup.onRetry(() => {
      const stopped = [...stoppedPrices.current];
      stoppedPrices.current.clear();
      for (const id of stopped) {
        const card = cardsRef.current.find((c) => c.id === id);
        if (card && card.pageLowestPrice === undefined) lookUpPriceRef.current(card);
      }
    });
  }, [priceLookup]);

  function clearCustomOrder() {
    edited();
    setCards((prev) => clearCustomOrderInState(prev));
  }

  return {
    cards,
    nameLanguage,
    pageStatus,
    /** Whether the deck's first Scryfall lookup is done (or timed out): until then, a loading state. */
    ready,
    zoneError,
    moveCard,
    setQuantity,
    setPrice,
    removeCard,
    reorderWithinGroup,
    clearCustomOrder,
    addCard,
    isDirty,
    saving,
    saveNotice,
    saveError,
    flaggedCardIds,
    dismissSaveError,
    startSave,
    openEditorSave,
  };
}

import { describe, expect, it, vi, beforeEach } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";
import * as messagingClient from "../lib/messaging/client";
import type { HiddenSaveOutcome } from "../lib/ligamagic/hidden-editor-save";
import { useDeck } from "./use-deck";
import { readFileSync } from "node:fs";
import path from "node:path";
import { createCardPriceLookup, type CardPriceLookup, type CardPriceResult } from "../lib/ligamagic/card-price";
import type { FetchLike } from "../lib/ligamagic/card-search";
import { createRequestGate } from "../lib/ligamagic/request-gate";
import type { CaptureSource } from "../lib/capture/capture-emitter";
import type { CaptureResult } from "../lib/capture/deck-page-parser";

let mockCapture: CaptureResult | undefined;
let captureListener: ((result: CaptureResult) => void) | undefined;
// Stands in for the content script's capture emitter: replays the current
// mockCapture on subscribe, and `resync()` publishes a later capture.
const captures: CaptureSource = {
  subscribe(listener) {
    captureListener = listener;
    if (mockCapture) listener(mockCapture);
    return () => {
      captureListener = undefined;
    };
  },
  latest: () => mockCapture,
};
function resync() {
  act(() => captureListener?.(mockCapture!));
}

describe("useDeck (task 2.5)", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    mockCapture = undefined;
    vi.spyOn(messagingClient, "backgroundClient", "get").mockReturnValue({
      lookupCard: vi.fn((): Promise<never> => new Promise(() => {})),
      lookupCards: vi.fn((): Promise<never> => new Promise(() => {})),
      lookupEligiblePrintings: vi.fn(),
      lookupDuelCategory: vi.fn(),
    });
    vi.stubGlobal("chrome", {
      storage: { local: { get: async () => ({}), set: async () => {} } },
    });
  });

  it("seeds cards from the page capture once it resolves", async () => {
    mockCapture = {
      status: "ok",
      cards: [{ id: "a", name: "Sol Ring", quantity: 1, zone: "mainDeck", pageLowestPrice: 4, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined }],
    };

    const { result } = renderHook(() => useDeck(captures, undefined));

    await waitFor(() => expect(result.current.cards).toHaveLength(1));
    expect(result.current.pageStatus).toBe("ok");
  });

  it("shows unrecognized-page status when the capture reports it", async () => {
    mockCapture = { status: "unrecognized-page" };

    const { result } = renderHook(() => useDeck(captures, undefined));

    await waitFor(() => expect(result.current.pageStatus).toBe("unrecognized-page"));
  });

  it("shows deck-unavailable status for LigaMagic's deleted or private deck page", async () => {
    mockCapture = { status: "deck-unavailable" };

    const { result } = renderHook(() => useDeck(captures, undefined));

    await waitFor(() => expect(result.current.pageStatus).toBe("deck-unavailable"));
  });

  it("moves a card between zones", async () => {
    mockCapture = {
      status: "ok",
      cards: [{ id: "a", name: "Sol Ring", quantity: 1, zone: "mainDeck", pageLowestPrice: 4, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined }],
    };

    const { result } = renderHook(() => useDeck(captures, undefined));
    await waitFor(() => expect(result.current.cards).toHaveLength(1));

    act(() => result.current.moveCard("a", "maybeboard"));

    expect(result.current.cards[0]?.zone).toBe("maybeboard");
  });

  it("requests all pending cards' enrichment in one batched call and applies results back by id (task 2.3)", async () => {
    mockCapture = {
      status: "ok",
      cards: [
        { id: "a", name: "Sol Ring", quantity: 1, zone: "mainDeck", pageLowestPrice: 4, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined },
        { id: "b", name: "Llanowar Elves", quantity: 1, zone: "mainDeck", pageLowestPrice: 1, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined },
      ],
    };
    const lookupCards = vi.fn(async (names: string[]) =>
      Object.fromEntries(
        names.map((name) => [
          name,
          { status: "ok" as const, card: { name, typeLine: "Artifact", colorIdentity: [], cmc: 1, layout: "normal" as const, legalInCommander: true, scryfallId: name, imageUrl: undefined, faceManaCosts: undefined } },
        ]),
      ),
    );
    vi.spyOn(messagingClient, "backgroundClient", "get").mockReturnValue({
      lookupCard: vi.fn(),
      lookupCards,
      lookupEligiblePrintings: vi.fn(),
      lookupDuelCategory: vi.fn(),
    });

    const { result } = renderHook(() => useDeck(captures, undefined));
    await waitFor(() => expect(result.current.cards).toHaveLength(2));
    await waitFor(() =>
      expect(result.current.cards.every((c) => c.enrichmentStatus === "ok")).toBe(true),
    );

    expect(lookupCards).toHaveBeenCalledTimes(1);
    expect(lookupCards).toHaveBeenCalledWith(["Sol Ring", "Llanowar Elves"]);
    expect(result.current.cards.find((c) => c.id === "a")?.enrichment?.name).toBe("Sol Ring");
    expect(result.current.cards.find((c) => c.id === "b")?.enrichment?.name).toBe("Llanowar Elves");
  });

  it("edits a card's quantity", async () => {
    mockCapture = {
      status: "ok",
      cards: [{ id: "a", name: "Sol Ring", quantity: 1, zone: "mainDeck", pageLowestPrice: 4, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined }],
    };

    const { result } = renderHook(() => useDeck(captures, undefined));
    await waitFor(() => expect(result.current.cards).toHaveLength(1));

    act(() => result.current.setQuantity("a", 4));

    expect(result.current.cards[0]?.quantity).toBe(4);
  });

  it("edits a card's price", async () => {
    mockCapture = {
      status: "ok",
      cards: [{ id: "a", name: "Sol Ring", quantity: 1, zone: "mainDeck", pageLowestPrice: 4, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined }],
    };

    const { result } = renderHook(() => useDeck(captures, undefined));
    await waitFor(() => expect(result.current.cards).toHaveLength(1));

    act(() => result.current.setPrice("a", 7.5));

    expect(result.current.cards[0]?.pageLowestPrice).toBe(7.5);
  });

  it("reorders cards within a group", async () => {
    mockCapture = {
      status: "ok",
      cards: [
        { id: "a", name: "Sol Ring", quantity: 1, zone: "mainDeck", pageLowestPrice: 4, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined },
        { id: "b", name: "Mind Stone", quantity: 1, zone: "mainDeck", pageLowestPrice: 1, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined },
      ],
    };

    const { result } = renderHook(() => useDeck(captures, undefined));
    await waitFor(() => expect(result.current.cards).toHaveLength(2));

    act(() => result.current.reorderWithinGroup("type", "Artifact", ["b", "a"]));

    expect(result.current.cards.find((c) => c.id === "b")?.customOrder).toEqual({
      axis: "type",
      groupKey: "Artifact",
      rank: 0,
    });
    expect(result.current.cards.find((c) => c.id === "a")?.customOrder).toEqual({
      axis: "type",
      groupKey: "Artifact",
      rank: 1,
    });
  });

  it("clears every card's custom order", async () => {
    mockCapture = {
      status: "ok",
      cards: [
        { id: "a", name: "Sol Ring", quantity: 1, zone: "mainDeck", pageLowestPrice: 4, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined },
      ],
    };

    const { result } = renderHook(() => useDeck(captures, undefined));
    await waitFor(() => expect(result.current.cards).toHaveLength(1));

    act(() => result.current.reorderWithinGroup("type", "Artifact", ["a"]));
    expect(result.current.cards[0]?.customOrder).toBeDefined();

    act(() => result.current.clearCustomOrder());
    expect(result.current.cards[0]?.customOrder).toBeUndefined();
  });

  it("keeps an edited price across a subsequent later re-capture", async () => {
    mockCapture = {
      status: "ok",
      cards: [{ id: "a", name: "Sol Ring", quantity: 1, zone: "mainDeck", pageLowestPrice: 4, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined }],
    };

    const { result } = renderHook(() => useDeck(captures, undefined));
    await waitFor(() => expect(result.current.cards).toHaveLength(1));

    act(() => result.current.setPrice("a", 7.5));

    mockCapture = {
      status: "ok",
      cards: [{ id: "a", name: "Sol Ring", quantity: 1, zone: "mainDeck", pageLowestPrice: 4, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined }],
    };
    resync();

    expect(result.current.cards[0]?.pageLowestPrice).toBe(7.5);
  });

  it("removes a card from the deck", async () => {
    mockCapture = {
      status: "ok",
      cards: [{ id: "a", name: "Sol Ring", quantity: 1, zone: "mainDeck", pageLowestPrice: 4, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined }],
    };

    const { result } = renderHook(() => useDeck(captures, undefined));
    await waitFor(() => expect(result.current.cards).toHaveLength(1));

    act(() => result.current.removeCard("a"));

    expect(result.current.cards).toHaveLength(0);
  });

  it("normalizes a non-basic card's captured quantity to 1, leaving a basic land's untouched", async () => {
    mockCapture = {
      status: "ok",
      cards: [
        { id: "a", name: "Sol Ring", quantity: 3, zone: "mainDeck", pageLowestPrice: 4, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined },
        { id: "b", name: "Island", quantity: 20, zone: "mainDeck", pageLowestPrice: 1, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined },
      ],
    };

    const { result } = renderHook(() => useDeck(captures, undefined));

    await waitFor(() => expect(result.current.cards).toHaveLength(2));
    expect(result.current.cards.find((c) => c.id === "a")?.quantity).toBe(1);
    expect(result.current.cards.find((c) => c.id === "b")?.quantity).toBe(20);
  });

  it("keeps the captured quantity outside singleton formats (all-ligamagic-formats)", async () => {
    mockCapture = {
      status: "ok",
      cards: [{ id: "a", name: "Lightning Bolt", quantity: 4, zone: "mainDeck", pageLowestPrice: 1, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined }],
    };

    const { result } = renderHook(() => useDeck(captures, undefined, { singleton: false }));

    await waitFor(() => expect(result.current.cards).toHaveLength(1));
    expect(result.current.cards[0]?.quantity).toBe(4);
  });

  it("re-normalizes a non-basic card's quantity on a later re-capture", async () => {
    mockCapture = {
      status: "ok",
      cards: [{ id: "a", name: "Sol Ring", quantity: 1, zone: "mainDeck", pageLowestPrice: 4, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined }],
    };

    const { result } = renderHook(() => useDeck(captures, undefined));
    await waitFor(() => expect(result.current.cards).toHaveLength(1));

    mockCapture = {
      status: "ok",
      cards: [{ id: "a", name: "Sol Ring", quantity: 2, zone: "mainDeck", pageLowestPrice: 4, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined }],
    };
    resync();

    await waitFor(() => expect(result.current.cards[0]?.quantity).toBe(1));
  });
});

describe("useDeck.addCard (card-search: user adds a search result to a chosen zone)", () => {
  const solRingResult = { cardId: 16117, namePrimary: "Anel Solar", nameSecondary: "Sol Ring" };
  let lookupCards: ReturnType<typeof vi.fn<(names: string[]) => Promise<never>>>;

  beforeEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    lookupCards = vi.fn((_names: string[]): Promise<never> => new Promise(() => {}));
    vi.spyOn(messagingClient, "backgroundClient", "get").mockReturnValue({
      lookupCard: vi.fn((): Promise<never> => new Promise(() => {})),
      lookupCards,
      lookupEligiblePrintings: vi.fn(),
      lookupDuelCategory: vi.fn(),
    });
    vi.stubGlobal("chrome", { storage: { local: { get: async () => ({}), set: async () => {} } } });
    mockCapture = {
      status: "ok",
      cards: [
        { id: "cmd", name: "Xyris, the Writhing Storm", quantity: 1, zone: "comandante", pageLowestPrice: 20, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined },
        { id: "forest", name: "Forest", quantity: 10, zone: "mainDeck", pageLowestPrice: 0.5, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined },
      ],
    };
  });

  function priceLookup(price: number | undefined) {
    return { lookup: vi.fn(async (): Promise<CardPriceResult> => ({ kind: "ok", price })), onRetry: vi.fn(() => () => {}) };
  }

  async function renderDeck<L extends CardPriceLookup>(lookup: L = priceLookup(6.84) as unknown as L) {
    const hook = renderHook(() => useDeck(captures, "1", { priceLookup: lookup }));
    await waitFor(() => expect(hook.result.current.cards).toHaveLength(2));
    return { ...hook, lookup };
  }

  it("puts the card in the chosen zone at once, named in English with the Portuguese name kept", async () => {
    const { result } = await renderDeck(priceLookup(undefined));
    let kind: string | undefined;
    act(() => {
      kind = result.current.addCard(solRingResult, "mainDeck");
    });
    expect(kind).toBe("added");
    expect(result.current.cards.find((c) => c.name === "Sol Ring")).toMatchObject({
      zone: "mainDeck",
      quantity: 1,
      pageNamePt: "Anel Solar",
      pageLowestPrice: undefined,
      enrichmentStatus: "pending",
    });
  });

  it("enriches the added card by its English name", async () => {
    const { result } = await renderDeck();
    act(() => {
      result.current.addCard(solRingResult, "mainDeck");
    });
    await waitFor(() => expect(lookupCards).toHaveBeenLastCalledWith(["Sol Ring"]));
  });

  it("fills the looked-up price, which the budget then counts", async () => {
    const { result, lookup } = await renderDeck();
    act(() => {
      result.current.addCard(solRingResult, "mainDeck");
    });
    expect(lookup.lookup).toHaveBeenCalledWith("Sol Ring");
    await waitFor(() => expect(result.current.cards.find((c) => c.name === "Sol Ring")?.pageLowestPrice).toBe(6.84));
    const { calculateBudget } = await import("../lib/budget/calculate-budget");
    // Comandante and basic lands aren't counted (budget-tracking).
    expect(calculateBudget(result.current.cards).total).toBeCloseTo(6.84);
  });

  it("keeps the price unknown when none is found", async () => {
    const { result } = await renderDeck(priceLookup(undefined));
    act(() => {
      result.current.addCard(solRingResult, "mainDeck");
    });
    await act(async () => {});
    expect(result.current.cards.find((c) => c.name === "Sol Ring")?.pageLowestPrice).toBeUndefined();
  });

  it("looks a price up again when the user retries after a block stopped it", async () => {
    const gate = createRequestGate();
    const fetchImpl = vi
      .fn<FetchLike>()
      .mockResolvedValueOnce(new Response("", { status: 403 }))
      .mockResolvedValueOnce(new Response(readFileSync(path.join(process.cwd(), "test/fixtures/ligamagic-card/sol-ring.html"), "utf8")));
    const { result } = await renderDeck(createCardPriceLookup({ gate, fetchImpl }));
    act(() => {
      result.current.addCard(solRingResult, "mainDeck");
    });
    await waitFor(() => expect(gate.reason()?.kind).toBe("challenge"));
    expect(result.current.cards.find((c) => c.name === "Sol Ring")?.pageLowestPrice).toBeUndefined();

    act(() => gate.retry());
    await waitFor(() => expect(result.current.cards.find((c) => c.name === "Sol Ring")?.pageLowestPrice).toBe(6.84));
    expect(fetchImpl).toHaveBeenCalledTimes(2);
  });

  it("does not look a price up again for a card removed meanwhile", async () => {
    const gate = createRequestGate();
    const fetchImpl = vi.fn<FetchLike>().mockResolvedValue(new Response("", { status: 500 }));
    const { result } = await renderDeck(createCardPriceLookup({ gate, fetchImpl }));
    act(() => {
      result.current.addCard(solRingResult, "mainDeck");
    });
    await waitFor(() => expect(gate.isBlocked()).toBe(true));
    const added = result.current.cards.find((c) => c.name === "Sol Ring");
    act(() => result.current.removeCard(added!.id));
    act(() => gate.retry());
    await act(async () => {});
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it("keeps a single copy of a card already in the deck and says so", async () => {
    const { result, lookup } = await renderDeck();
    act(() => {
      result.current.addCard(solRingResult, "mainDeck");
    });
    let kind: string | undefined;
    act(() => {
      kind = result.current.addCard(solRingResult, "maybeboard");
    });
    expect(kind).toBe("duplicate");
    expect(result.current.cards.filter((c) => c.name === "Sol Ring")).toHaveLength(1);
    expect(result.current.zoneError).toEqual({ zone: "maybeboard", message: "Sol Ring já está no deck." });
    expect(lookup.lookup).toHaveBeenCalledTimes(1);
  });

  it("refuses a card for a full Comandante zone with the organizer's message", async () => {
    const { result, lookup } = await renderDeck();
    let kind: string | undefined;
    act(() => {
      kind = result.current.addCard({ cardId: 1, namePrimary: "Atraxa, Grand Unifier" }, "comandante");
    });
    expect(kind).toBe("rejected");
    expect(result.current.zoneError?.zone).toBe("comandante");
    expect(result.current.zoneError?.message).toContain("Comandante já tem um comandante");
    expect(result.current.cards).toHaveLength(2);
    expect(lookup.lookup).not.toHaveBeenCalled();
  });

  it("sends no price lookup for a basic land and adds a copy to the zone's entry", async () => {
    const { result, lookup } = await renderDeck();
    act(() => {
      result.current.addCard({ cardId: 2, namePrimary: "Floresta", nameSecondary: "Forest" }, "mainDeck");
    });
    expect(result.current.cards.find((c) => c.id === "forest")?.quantity).toBe(11);
    expect(lookup.lookup).not.toHaveBeenCalled();
  });

  it("keeps added cards across a later re-capture, as a local edit", async () => {
    const { result } = await renderDeck();
    act(() => {
      result.current.addCard(solRingResult, "mainDeck");
    });
    resync();
    expect(result.current.cards.some((c) => c.name === "Sol Ring")).toBe(true);
  });
});

describe("useDeck save (ligamagic-deck-save)", () => {
  const captured = (id: string, name: string, zone: "comandante" | "mainDeck" | "sideboard" | "maybeboard", extra = {}) => ({
    id, name, quantity: 1, zone, pageLowestPrice: 2, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined, ...extra,
  });

  function memoryStorage() {
    const data = new Map<string, string>();
    return { data, getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v), removeItem: (k: string) => void data.delete(k) };
  }

  beforeEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.spyOn(messagingClient, "backgroundClient", "get").mockReturnValue({
      lookupCard: vi.fn((): Promise<never> => new Promise(() => {})),
      lookupCards: vi.fn((): Promise<never> => new Promise(() => {})),
      lookupEligiblePrintings: vi.fn(),
      lookupDuelCategory: vi.fn(),
    });
    vi.stubGlobal("chrome", { storage: { local: { get: async () => ({}), set: async () => {} } } });
    mockCapture = {
      status: "ok",
      cards: [
        captured("c1", "Xyris, the Writhing Storm", "comandante"),
        captured("c2", "Sol Ring", "mainDeck"),
        captured("c3", "Ponder", "sideboard"),
        captured("c4", "Rhystic Study", "maybeboard"),
        captured("c5", "Forest", "mainDeck", { quantity: 10 }),
      ],
    };
  });

  async function renderDeck(
    storage = memoryStorage(),
    navigate = vi.fn(),
    hiddenSave = vi.fn((): Promise<HiddenSaveOutcome> => new Promise(() => {})),
    reload = vi.fn(),
  ) {
    const hook = renderHook(() =>
      useDeck(captures, "42", { saveStorage: storage, navigate, reload, hiddenSave, origin: "https://www.ligamagic.com.br", now: () => 5000 }),
    );
    await waitFor(() => expect(hook.result.current.cards).toHaveLength(5));
    return { ...hook, storage, navigate, hiddenSave, reload };
  }

  it("is clean right after a capture", async () => {
    const { result } = await renderDeck();
    expect(result.current.isDirty).toBe(false);
  });

  it.each([
    ["a move", (r: ReturnType<typeof useDeck>) => r.moveCard("c3", "mainDeck")],
    ["an add", (r: ReturnType<typeof useDeck>) => void r.addCard({ cardId: 1, namePrimary: "Brainstorm" }, "mainDeck")],
    ["a quantity change", (r: ReturnType<typeof useDeck>) => r.setQuantity("c5", 9)],
    ["a removal", (r: ReturnType<typeof useDeck>) => r.removeCard("c2")],
  ])("marks the deck dirty after %s", async (_label, edit) => {
    const { result } = await renderDeck();
    act(() => edit(result.current));
    expect(result.current.isDirty).toBe(true);
  });

  it.each([
    ["a manual price edit", (r: ReturnType<typeof useDeck>) => r.setPrice("c2", 9)],
    ["a reorder", (r: ReturnType<typeof useDeck>) => r.reorderWithinGroup("type", "Artefato", ["c2"])],
  ])("keeps the deck clean after %s", async (_label, edit) => {
    const { result } = await renderDeck();
    act(() => edit(result.current));
    expect(result.current.isDirty).toBe(false);
  });

  it("asks before leaving with unsaved changes, but not when clean or saving", async () => {
    const { result } = await renderDeck();
    const leave = () => {
      const event = new Event("beforeunload", { cancelable: true });
      window.dispatchEvent(event);
      return event.defaultPrevented;
    };
    expect(leave()).toBe(false);
    act(() => result.current.moveCard("c3", "mainDeck"));
    expect(leave()).toBe(true);
    act(() => {
      result.current.startSave();
    });
    expect(leave()).toBe(false);
  });

  it("saves in LigaMagic's editor without leaving the page, with the card behind each line", async () => {
    const { result, hiddenSave, navigate } = await renderDeck();
    act(() => result.current.moveCard("c4", "mainDeck"));
    let started = false;
    act(() => {
      started = result.current.startSave();
    });
    expect(started).toBe(true);
    expect(navigate).not.toHaveBeenCalled();
    expect(hiddenSave).toHaveBeenCalledWith({
      editorUrl: "https://www.ligamagic.com.br/?view=dks/editar&id=42",
      lists: { commander: "Xyris, the Writhing Storm", partner: "", main: "1 Sol Ring\n1 Rhystic Study\n10 Forest", side: "1 Ponder", maybe: "", commanderAliases: ["Xyris, the Writhing Storm"], partnerAliases: [] },
      lineCardIds: { commander: ["c1"], partner: [], main: ["c2", "c4", "c5"], side: ["c3"], maybe: [] },
    });
    expect(result.current.saving).toBe(true);
    // A second click while it runs does nothing.
    act(() => {
      expect(result.current.startSave()).toBe(false);
    });
    expect(hiddenSave).toHaveBeenCalledTimes(1);
  });

  it("loads LigaMagic's editor right after the deck has loaded, when it can be saved, and saves through it", async () => {
    const save = vi.fn((): Promise<HiddenSaveOutcome> => new Promise(() => {}));
    const dispose = vi.fn();
    const preloadEditor = vi.fn(() => ({ save, dispose }));
    // One storage for every render: a new one each time re-runs the capture effect without end.
    const storage = memoryStorage();
    const hook = renderHook(() =>
      // The deck counts as loaded soon even though this mock Scryfall never answers.
      useDeck(captures, "42", { saveStorage: storage, canSave: true, preloadEditor, origin: "https://www.ligamagic.com.br", firstEnrichmentTimeoutMs: 50 }),
    );
    // Not while the deck loads: right after it has.
    expect(preloadEditor).not.toHaveBeenCalled();
    await waitFor(() => expect(hook.result.current.ready).toBe(true));
    expect(preloadEditor).toHaveBeenCalledWith("https://www.ligamagic.com.br/?view=dks/editar&id=42");
    act(() => {
      hook.result.current.startSave();
    });
    expect(save).toHaveBeenCalledTimes(1);
    expect(preloadEditor).toHaveBeenCalledTimes(1);
    hook.unmount();
    expect(dispose).toHaveBeenCalled();
  });

  it("preloads no editor for a deck that can't be saved", async () => {
    const preloadEditor = vi.fn();
    const storage = memoryStorage();
    const hook = renderHook(() => useDeck(captures, "42", { saveStorage: storage, preloadEditor, firstEnrichmentTimeoutMs: 50 }));
    await waitFor(() => expect(hook.result.current.ready).toBe(true));
    expect(preloadEditor).not.toHaveBeenCalled();
  });

  it("once saved, hands the manual prices to the reloaded page and reloads it", async () => {
    const { result, storage, reload } = await renderDeck(memoryStorage(), vi.fn(), vi.fn(async (): Promise<HiddenSaveOutcome> => ({ kind: "saved" })));
    act(() => result.current.setPrice("c2", 3.5));
    act(() => result.current.moveCard("c4", "mainDeck"));
    act(() => {
      result.current.startSave();
    });
    await waitFor(() => expect(reload).toHaveBeenCalledTimes(1));
    expect(JSON.parse(storage.data.get("ligamagic-deckbuilder-enhancer:pendingSave:42") ?? "null")).toMatchObject({ status: "submitted", manualPrices: { "Sol Ring": 3.5 } });
    expect(result.current.saving).toBe(true);
  });

  it("when LigaMagic rejects the deck, keeps the edits and shows its errors and flagged cards", async () => {
    const errors = {
      message: { title: "Preenchimento inválido", lines: ["Identificamos linhas com valores inválidos."] },
      lines: [{ list: "main" as const, index: 1, text: "1 Rhystic Study", cardId: "c4" }],
    };
    const { result, reload } = await renderDeck(memoryStorage(), vi.fn(), vi.fn(async (): Promise<HiddenSaveOutcome> => ({ kind: "rejected", errors })));
    act(() => result.current.moveCard("c4", "mainDeck"));
    act(() => {
      result.current.startSave();
    });
    await waitFor(() => expect(result.current.saveError).toEqual({ kind: "rejected", errors }));
    expect(result.current.saving).toBe(false);
    expect(result.current.isDirty).toBe(true);
    expect([...result.current.flaggedCardIds]).toEqual(["c4"]);
    expect(reload).not.toHaveBeenCalled();

    // An edit clears the old errors and marks.
    act(() => result.current.removeCard("c4"));
    expect(result.current.saveError).toBeUndefined();
    expect(result.current.flaggedCardIds.size).toBe(0);
  });

  it("when the hidden editor can't be used, says so and can be dismissed", async () => {
    const { result } = await renderDeck(memoryStorage(), vi.fn(), vi.fn(async (): Promise<HiddenSaveOutcome> => ({ kind: "unavailable", reason: "no-editor" })));
    act(() => result.current.moveCard("c4", "mainDeck"));
    act(() => {
      result.current.startSave();
    });
    await waitFor(() => expect(result.current.saveError).toEqual({ kind: "unavailable", reason: "no-editor" }));
    act(() => result.current.dismissSaveError());
    expect(result.current.saveError).toBeUndefined();
    expect(result.current.isDirty).toBe(true);
  });

  it("'Abrir no editor do LigaMagic' hands the lists, working copy and manual prices to the editor in this tab", async () => {
    const { result, storage, navigate } = await renderDeck();
    act(() => result.current.setPrice("c2", 3.5));
    act(() => result.current.moveCard("c4", "mainDeck"));
    let started = false;
    act(() => {
      started = result.current.openEditorSave();
    });
    expect(started).toBe(true);
    expect(navigate).toHaveBeenCalledWith("https://www.ligamagic.com.br/?view=dks/editar&id=42");
    const entry = JSON.parse(storage.data.get("ligamagic-deckbuilder-enhancer:pendingSave:42") ?? "null");
    expect(entry).toMatchObject({
      createdAt: 5000,
      status: "pending",
      lists: { commander: "Xyris, the Writhing Storm", partner: "", main: "1 Sol Ring\n1 Rhystic Study\n10 Forest", side: "1 Ponder", maybe: "" },
      manualPrices: { "Sol Ring": 3.5 },
    });
    expect(entry.workingCopy).toHaveLength(5);
    expect(result.current.saving).toBe(true);
  });

  it("after a successful save, takes the fresh capture as clean and keeps manual prices", async () => {
    const storage = memoryStorage();
    storage.setItem("ligamagic-deckbuilder-enhancer:pendingSave:42", JSON.stringify({
      createdAt: 1, status: "submitted", lists: { commander: "", partner: "", main: "", side: "", maybe: "" }, workingCopy: [], manualPrices: { "Sol Ring": 3.5 },
    }));
    const { result } = await renderDeck(storage);
    expect(result.current.isDirty).toBe(false);
    expect(result.current.cards.find((c) => c.name === "Sol Ring")).toMatchObject({ pageLowestPrice: 3.5, manualPrice: true });
    expect(result.current.saveNotice).toBe("Deck salvo no LigaMagic");
    expect(storage.data.size).toBe(0);
  });

  it("after a rejected save, restores the dirty working copy", async () => {
    const storage = memoryStorage();
    const working = [
      { ...captured("c1", "Xyris, the Writhing Storm", "comandante"), enrichment: undefined, enrichmentStatus: "pending" },
      { ...captured("added-3", "Brainstorm", "mainDeck"), enrichment: undefined, enrichmentStatus: "pending" },
      { ...captured("c2", "Sol Ring", "mainDeck"), enrichment: undefined, enrichmentStatus: "pending" },
      { ...captured("c3", "Ponder", "sideboard"), enrichment: undefined, enrichmentStatus: "pending" },
      { ...captured("c5", "Forest", "mainDeck", { quantity: 10 }), enrichment: undefined, enrichmentStatus: "pending" },
    ];
    storage.setItem("ligamagic-deckbuilder-enhancer:pendingSave:42", JSON.stringify({
      createdAt: 1, status: "restore", lists: { commander: "", partner: "", main: "", side: "", maybe: "" }, workingCopy: working, manualPrices: {},
    }));
    const { result } = await renderDeck(storage);
    expect(result.current.cards.map((c) => c.name)).toContain("Brainstorm");
    expect(result.current.cards.map((c) => c.name)).not.toContain("Rhystic Study");
    expect(result.current.isDirty).toBe(true);
    expect(storage.data.size).toBe(0);

    // A later capture doesn't overwrite the restored work, and new adds get fresh ids.
    resync();
    expect(result.current.cards.map((c) => c.name)).toContain("Brainstorm");
    act(() => void result.current.addCard({ cardId: 9, namePrimary: "Ponder II" }, "mainDeck"));
    const ids = result.current.cards.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("leaves a still-pending entry alone on the deck page", async () => {
    const storage = memoryStorage();
    storage.setItem("ligamagic-deckbuilder-enhancer:pendingSave:42", JSON.stringify({
      createdAt: 1, status: "pending", lists: { commander: "", partner: "", main: "", side: "", maybe: "" }, workingCopy: [], manualPrices: {},
    }));
    const { result } = await renderDeck(storage);
    expect(result.current.isDirty).toBe(false);
    expect(storage.data.size).toBe(1);
  });

  describe("first load (ready)", () => {
    const solRing = { id: "a", name: "Sol Ring", quantity: 1, zone: "mainDeck" as const, pageLowestPrice: 4, pageImageUrl: undefined, pageManaCostSymbols: undefined, pageNamePt: undefined };
    const enrichment = {
      name: "Sol Ring",
      typeLine: "Artifact",
      colorIdentity: [],
      cmc: 1,
      layout: "normal" as const,
      legalInCommander: true,
      scryfallId: "sol-ring",
      imageUrl: undefined,
      faceManaCosts: undefined,
    };

    function lookupsResolvingWith(lookupCards: ReturnType<typeof vi.fn>) {
      vi.spyOn(messagingClient, "backgroundClient", "get").mockReturnValue({
        lookupCard: vi.fn(),
        lookupCards,
        lookupEligiblePrintings: vi.fn(),
        lookupDuelCategory: vi.fn(),
      } as never);
    }

    it("is not ready while the cards wait for Scryfall, and ready once they have their data", async () => {
      let resolve!: (value: Record<string, unknown>) => void;
      lookupsResolvingWith(vi.fn(() => new Promise((r) => (resolve = r))));
      mockCapture = { status: "ok", cards: [solRing] };

      const { result } = renderHook(() => useDeck(captures, undefined));
      await waitFor(() => expect(result.current.cards).toHaveLength(1));
      expect(result.current.ready).toBe(false);

      await act(async () => resolve({ "Sol Ring": { status: "ok", card: enrichment } }));
      await waitFor(() => expect(result.current.ready).toBe(true));
      expect(result.current.cards[0]?.enrichment?.typeLine).toBe("Artifact");
    });

    it("is ready when Scryfall can't place a card, too", async () => {
      lookupsResolvingWith(vi.fn(async () => ({ "Sol Ring": { status: "unavailable" } })));
      mockCapture = { status: "ok", cards: [solRing] };

      const { result } = renderHook(() => useDeck(captures, undefined));
      await waitFor(() => expect(result.current.ready).toBe(true));
    });

    it("shows the deck anyway once the wait runs out", async () => {
      lookupsResolvingWith(vi.fn(() => new Promise(() => {})));
      mockCapture = { status: "ok", cards: [solRing] };

      const { result } = renderHook(() => useDeck(captures, undefined, { firstEnrichmentTimeoutMs: 30 }));
      await waitFor(() => expect(result.current.cards).toHaveLength(1));
      expect(result.current.ready).toBe(false);
      await waitFor(() => expect(result.current.ready).toBe(true));
    });

    it("is ready at once for an empty deck", async () => {
      mockCapture = { status: "ok", cards: [] };

      const { result } = renderHook(() => useDeck(captures, undefined));
      await waitFor(() => expect(result.current.ready).toBe(true));
    });

    it("keeps a card's Scryfall data through a new capture of the page, so it doesn't regroup", async () => {
      const lookupCards = vi.fn(async () => ({ "Sol Ring": { status: "ok", card: enrichment } }));
      lookupsResolvingWith(lookupCards);
      mockCapture = { status: "ok", cards: [solRing] };

      const { result } = renderHook(() => useDeck(captures, undefined));
      await waitFor(() => expect(result.current.ready).toBe(true));

      mockCapture = { status: "ok", cards: [{ ...solRing, id: "a2" }] };
      resync();

      expect(result.current.cards[0]).toMatchObject({ id: "a2", enrichmentStatus: "ok" });
      expect(result.current.cards[0]?.enrichment?.typeLine).toBe("Artifact");
      expect(lookupCards).toHaveBeenCalledTimes(1);
    });
  });
});

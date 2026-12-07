import { describe, expect, it } from "vitest";
import type { DeckCard } from "../deck/types";
import {
  applyManualPrices,
  buildSaveLists,
  collectManualPrices,
  deletePendingSave,
  isFresh,
  pendingSaveKey,
  readPendingSave,
  writePendingSave,
  PENDING_SAVE_MAX_AGE_MS,
  type PendingSave,
} from "./save-handoff";

function card(name: string, zone: DeckCard["zone"], extra: Partial<DeckCard> = {}): DeckCard {
  return {
    id: name,
    name,
    quantity: 1,
    zone,
    pageLowestPrice: 1,
    pageImageUrl: undefined,
    pageManaCostSymbols: undefined,
    pageNamePt: undefined,
    enrichment: undefined,
    enrichmentStatus: "ok",
    ...extra,
  };
}

function memoryStorage() {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
    removeItem: (key: string) => void data.delete(key),
  };
}

describe("buildSaveLists (ligamagic-deck-save: saved lists match LigaMagic's zones)", () => {
  const deck = [
    card("Xyris, the Writhing Storm", "comandante"),
    card("Tymna the Weaver", "comandanteParceiro"),
    card("Sol Ring", "mainDeck"),
    card("Forest", "mainDeck", { quantity: 10 }),
    card("Ponder", "sideboard"),
    card("Rhystic Study", "maybeboard"),
  ];

  it("puts each zone in its LigaMagic field, as <quantity> <name> lines", () => {
    expect(buildSaveLists(deck)).toMatchObject({
      commander: "Xyris, the Writhing Storm",
      partner: "Tymna the Weaver",
      main: "1 Sol Ring\n10 Forest",
      side: "1 Ponder",
      maybe: "1 Rhystic Study",
    });
  });

  it("sends a Sideboard card moved into Main Deck to the main list only", () => {
    const moved = deck.map((c) => (c.name === "Ponder" ? { ...c, zone: "mainDeck" as const } : c));
    const lists = buildSaveLists(moved);
    expect(lists.main).toContain("1 Ponder");
    expect(lists.side).toBe("");
  });

  it("names the commander and partner in every language, to find them in LigaMagic's editor", () => {
    const lists = buildSaveLists([
      card("Tymna the Weaver", "comandante", { pageNamePt: "Timna, a Tecelã" }),
      card("Thrasios, Triton Hero", "comandanteParceiro", { pageNamePt: "Trásio, Herói Talassido" }),
    ]);
    expect(lists.commanderAliases).toEqual(["Tymna the Weaver", "Timna, a Tecelã"]);
    expect(lists.partnerAliases).toEqual(["Thrasios, Triton Hero", "Trásio, Herói Talassido"]);
  });

  it("leaves the commander fields empty when those zones are", () => {
    const lists = buildSaveLists([card("Sol Ring", "mainDeck")]);
    expect(lists.commander).toBe("");
    expect(lists.partner).toBe("");
  });

  it("drops cards whose quantity was brought to 0", () => {
    expect(buildSaveLists([card("Forest", "mainDeck", { quantity: 0 })]).main).toBe("");
  });
});

describe("manual prices", () => {
  it("collects only typed prices, and reapplies them by name", () => {
    const prices = collectManualPrices([card("Sol Ring", "mainDeck", { pageLowestPrice: 3, manualPrice: true }), card("Ponder", "maybeboard")]);
    expect(prices).toEqual({ "Sol Ring": 3 });
    const recaptured = applyManualPrices([card("sol ring", "mainDeck", { pageLowestPrice: 6.84 }), card("Ponder", "maybeboard")], prices);
    expect(recaptured[0]).toMatchObject({ pageLowestPrice: 3, manualPrice: true });
    expect(recaptured[1]?.pageLowestPrice).toBe(1);
  });
});

describe("the sessionStorage entry", () => {
  const entry: PendingSave = {
    createdAt: 1000,
    status: "pending",
    lists: { commander: "", partner: "", main: "1 Sol Ring", side: "", maybe: "" },
    workingCopy: [card("Sol Ring", "mainDeck")],
    manualPrices: {},
  };

  it("round-trips under the deck's key, and is deleted", () => {
    const storage = memoryStorage();
    writePendingSave(storage, "42", entry);
    expect(storage.data.has(pendingSaveKey("42"))).toBe(true);
    expect(pendingSaveKey("42")).toBe("ligamagic-deckbuilder-enhancer:pendingSave:42");
    expect(readPendingSave(storage, "42")).toEqual(entry);
    expect(readPendingSave(storage, "43")).toBeUndefined();
    deletePendingSave(storage, "42");
    expect(readPendingSave(storage, "42")).toBeUndefined();
  });

  it("ignores a malformed entry", () => {
    const storage = memoryStorage();
    storage.setItem(pendingSaveKey("42"), "{not json");
    expect(readPendingSave(storage, "42")).toBeUndefined();
    storage.setItem(pendingSaveKey("42"), JSON.stringify({ ...entry, status: "other" }));
    expect(readPendingSave(storage, "42")).toBeUndefined();
  });

  it("is fresh for 2 minutes", () => {
    expect(isFresh(entry, 1000 + PENDING_SAVE_MAX_AGE_MS)).toBe(true);
    expect(isFresh(entry, 1001 + PENDING_SAVE_MAX_AGE_MS)).toBe(false);
  });
});

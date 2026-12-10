import { describe, expect, it } from "vitest";
import type { DeckCard } from "../deck/types";
import {
  EMPTY_DECK_FILTER,
  activeFilterCount,
  matchesDeckFilter,
  parsePriceInput,
  type DeckFilter,
} from "./deck-filter";

function card(
  name: string,
  overrides: { typeLine?: string; colorIdentity?: string[]; cmc?: number; price?: number; pt?: string; enriched?: boolean } = {},
): DeckCard {
  const { typeLine = "Creature — Elf", colorIdentity = ["G"], cmc = 1, price = 1, pt, enriched = true } = overrides;
  return {
    id: name,
    name,
    quantity: 1,
    zone: "mainDeck",
    pageLowestPrice: price,
    pageImageUrl: undefined,
    pageManaCostSymbols: undefined,
    pageNamePt: pt,
    enrichment: enriched
      ? {
          name,
          typeLine,
          colorIdentity,
          cmc,
          layout: "normal",
          legalInCommander: true,
          scryfallId: name,
          imageUrl: undefined,
          faceManaCosts: undefined,
        }
      : undefined,
    enrichmentStatus: enriched ? "ok" : "pending",
  };
}

const filter = (f: Partial<DeckFilter>): DeckFilter => ({ ...EMPTY_DECK_FILTER, ...f });

describe("deck filter", () => {
  it("shows every card when nothing is in use", () => {
    expect(matchesDeckFilter(card("A", { enriched: false }), EMPTY_DECK_FILTER)).toBe(true);
    expect(activeFilterCount(EMPTY_DECK_FILTER)).toBe(0);
  });

  it("matches the English or Portuguese name", () => {
    const elves = card("Llanowar Elves", { pt: "Elfos de Llanowar" });
    expect(matchesDeckFilter(elves, filter({ name: "llanowar" }))).toBe(true);
    expect(matchesDeckFilter(elves, filter({ name: "elfos" }))).toBe(true);
    expect(matchesDeckFilter(elves, filter({ name: "goblin" }))).toBe(false);
  });

  it("matches any chosen color of the color identity, and colorless", () => {
    const gruul = card("Gruul", { colorIdentity: ["R", "G"] });
    const ring = card("Sol Ring", { colorIdentity: [] });
    expect(matchesDeckFilter(gruul, filter({ colors: ["R"] }))).toBe(true);
    expect(matchesDeckFilter(gruul, filter({ colors: ["U", "B"] }))).toBe(false);
    expect(matchesDeckFilter(ring, filter({ colors: ["C"] }))).toBe(true);
    expect(matchesDeckFilter(ring, filter({ colors: ["G"] }))).toBe(false);
  });

  it("matches the chosen mana values, the last one standing for every higher value", () => {
    expect(matchesDeckFilter(card("Two", { cmc: 2 }), filter({ cmc: [2, 3] }))).toBe(true);
    expect(matchesDeckFilter(card("Four", { cmc: 4 }), filter({ cmc: [2, 3] }))).toBe(false);
    expect(matchesDeckFilter(card("Ten", { cmc: 10 }), filter({ cmc: [7] }))).toBe(true);
  });

  it("matches any type on the type line", () => {
    const golem = card("Golem", { typeLine: "Artifact Creature — Golem" });
    expect(matchesDeckFilter(golem, filter({ types: ["Artifact"] }))).toBe(true);
    expect(matchesDeckFilter(golem, filter({ types: ["Creature"] }))).toBe(true);
    expect(matchesDeckFilter(golem, filter({ types: ["Land"] }))).toBe(false);
  });

  it("leaves out a card not yet read from Scryfall while a color, mana value or type is chosen", () => {
    const pending = card("Pending", { enriched: false });
    expect(matchesDeckFilter(pending, filter({ name: "pend" }))).toBe(true);
    expect(matchesDeckFilter(pending, filter({ colors: ["G"] }))).toBe(false);
    expect(matchesDeckFilter(pending, filter({ cmc: [1] }))).toBe(false);
    expect(matchesDeckFilter(pending, filter({ types: ["Creature"] }))).toBe(false);
  });

  it("matches a price range with either bound open, and leaves out unpriced cards", () => {
    expect(matchesDeckFilter(card("Cheap", { price: 2.5 }), filter({ priceMax: "2,50" }))).toBe(true);
    expect(matchesDeckFilter(card("Dear", { price: 40 }), filter({ priceMin: "10", priceMax: "30" }))).toBe(false);
    expect(matchesDeckFilter(card("Dear", { price: 40 }), filter({ priceMin: "10" }))).toBe(true);
    const unpriced = { ...card("Unpriced"), pageLowestPrice: undefined };
    expect(matchesDeckFilter(unpriced, filter({ priceMin: "0" }))).toBe(false);
  });

  it("counts the categories in use", () => {
    expect(activeFilterCount(filter({ name: "x", colors: ["W", "U"], priceMax: "5" }))).toBe(3);
    expect(activeFilterCount(filter({ name: "  ", priceMin: "abc" }))).toBe(0);
  });

  it("shows only a chart selection's cards, as one more category", () => {
    const chart = filter({ chart: { key: "curve:color:1", label: "Custo 1", cardIds: ["A"] } });
    expect(matchesDeckFilter(card("A"), chart)).toBe(true);
    expect(matchesDeckFilter(card("B"), chart)).toBe(false);
    expect(activeFilterCount(chart)).toBe(1);
  });

  it("reads typed prices", () => {
    expect(parsePriceInput("2,50")).toBe(2.5);
    expect(parsePriceInput("R$ 10")).toBe(10);
    expect(parsePriceInput("")).toBeUndefined();
    expect(parsePriceInput("abc")).toBeUndefined();
  });
});

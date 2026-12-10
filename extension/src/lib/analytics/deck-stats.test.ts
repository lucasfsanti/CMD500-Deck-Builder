import { describe, expect, it } from "vitest";
import { averageManaValue, colorBalance, manaCurve, typeBars } from "./deck-stats";
import type { CardEnrichment, DeckCard, Zone } from "../deck/types";

function card(
  name: string,
  enrichment: Partial<CardEnrichment>,
  { quantity = 1, zone = "mainDeck" as Zone, symbols }: { quantity?: number; zone?: Zone; symbols?: string[] } = {},
): DeckCard {
  return {
    id: name,
    name,
    quantity,
    zone,
    pageLowestPrice: 1,
    pageImageUrl: undefined,
    pageManaCostSymbols: symbols,
    pageNamePt: undefined,
    enrichment: {
      name,
      typeLine: "Creature — Elf",
      colorIdentity: ["G"],
      cmc: 1,
      layout: "normal",
      legalInCommander: true,
      scryfallId: name,
      imageUrl: undefined,
      faceManaCosts: undefined,
      ...enrichment,
    },
    enrichmentStatus: "ok",
  };
}

const elf = card("Llanowar Elves", { producedMana: ["G"] }, { symbols: ["G"] });
const counterspell = card("Counterspell", { typeLine: "Instant", colorIdentity: ["U"], cmc: 2 }, { symbols: ["U", "U"] });
const charm = card("Simic Charm", { typeLine: "Instant", colorIdentity: ["G", "U"], cmc: 3 }, { symbols: ["G", "U", "GU"] });
const ring = card("Sol Ring", { typeLine: "Artifact", colorIdentity: [], cmc: 1, producedMana: ["C"] }, { symbols: ["1"] });
const titan = card("Ulamog", { typeLine: "Legendary Creature — Eldrazi", colorIdentity: [], cmc: 11 }, { symbols: ["11"] });
const forest = card("Forest", { typeLine: "Basic Land — Forest", cmc: 0 }, { quantity: 10 });
const island = card("Island", { typeLine: "Basic Land — Island", colorIdentity: ["U"], cmc: 0, producedMana: ["U"] }, { quantity: 6 });
const maybe = card("Ponder", { typeLine: "Sorcery", colorIdentity: ["U"] }, { zone: "maybeboard" });
const DECK = [elf, counterspell, charm, ring, titan, forest, island, maybe];

describe("manaCurve", () => {
  it("has a column for each mana value up to 7+, Main Deck's spells only, split by color", () => {
    const curve = manaCurve(DECK, "color");
    expect(curve.map((bar) => bar.label)).toEqual(["0", "1", "2", "3", "4", "5", "6", "7+"]);
    expect(curve.map((bar) => bar.total)).toEqual([0, 2, 1, 1, 0, 0, 0, 1]);
    expect(curve[1]!.segments.map((s) => [s.series, s.count])).toEqual([
      ["G", 1],
      ["C", 1],
    ]);
    expect(curve[3]!.segments.map((s) => s.series)).toEqual(["M"]);
    expect(curve[7]!.segments[0]!.cards).toEqual([titan]);
  });

  it("can split each column into permanents and spells instead", () => {
    const curve = manaCurve(DECK, "kind");
    expect(curve[1]!.segments.map((s) => [s.series, s.count])).toEqual([["permanent", 2]]);
    expect(curve[2]!.segments.map((s) => [s.series, s.count])).toEqual([["spell", 1]]);
  });

  it("counts each card's copies", () => {
    expect(manaCurve([card("Bolt", { colorIdentity: ["R"] }, { quantity: 4 })], "color")[1]!.total).toBe(4);
  });
});

describe("typeBars", () => {
  it("lists the types in the deck, in the organizer's order, each split by color", () => {
    const bars = typeBars(DECK);
    expect(bars.map((bar) => [bar.label, bar.total])).toEqual([
      ["Criatura", 2],
      ["Mágica Instantânea", 2],
      ["Artefato", 1],
      ["Terreno", 16],
    ]);
    expect(bars[0]!.segments.map((s) => s.series)).toEqual(["G", "C"]);
    expect(bars[3]!.segments.map((s) => [s.series, s.count])).toEqual([
      ["U", 6],
      ["G", 10],
    ]);
  });
});

describe("averageManaValue", () => {
  it("averages without the lands, and with them counted at 0", () => {
    // Spells: 1 + 2 + 3 + 1 + 11 = 18 over 5. With 16 lands: 18 over 21.
    const average = averageManaValue(DECK)!;
    expect(average.withoutLands).toBeCloseTo(3.6);
    expect(average.withLands).toBeCloseTo(18 / 21);
  });

  it("is undefined for an empty Main Deck", () => {
    expect(averageManaValue([maybe])).toBeUndefined();
  });
});

describe("colorBalance", () => {
  it("sets each color's share of the cost symbols beside its share of the mana sources", () => {
    const { rows, unknownSources } = colorBalance(DECK);
    // Symbols: G (elf), U U (counterspell), G U GU→G+U (charm) = G 3, U 4.
    // Sources: elf G, Sol Ring C, 10 Forests G (by name), 6 Islands U.
    expect(rows.map((r) => [r.color, r.pips, r.sources])).toEqual([
      ["U", 4, 6],
      ["G", 3, 11],
      ["C", 0, 1],
    ]);
    expect(rows[0]!.pipShare).toBeCloseTo(4 / 7);
    expect(rows[1]!.sourceShare).toBeCloseTo(11 / 18);
    expect(rows[1]!.sourceCards).toEqual([elf, forest]);
    expect(unknownSources).toBe(0);
  });

  it("counts a Phyrexian symbol for its color and a {C} as colorless, and notes lands without data", () => {
    const deck = [
      card("Mutagenic Growth", { typeLine: "Instant", cmc: 1 }, { symbols: ["GP"] }),
      card("Thought-Knot Seer", { colorIdentity: [], cmc: 4 }, { symbols: ["3", "C"] }),
      card("Old Dual", { typeLine: "Land", cmc: 0 }, { quantity: 2 }),
    ];
    const { rows, unknownSources } = colorBalance(deck);
    expect(rows.map((r) => [r.color, r.pips])).toEqual([
      ["G", 1],
      ["C", 1],
    ]);
    expect(unknownSources).toBe(2);
  });
});

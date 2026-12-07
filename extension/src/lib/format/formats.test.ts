import { describe, expect, it } from "vitest";
import { FORMAT_RULES, formatById, formatByLabel } from "./formats";
import { validateDeck } from "./deck-validation";
import type { DeckCard } from "../deck/types";

describe("format rules (all-ligamagic-formats)", () => {
  it("covers every format in LigaMagic's editor, once", () => {
    const ids = FORMAT_RULES.map((rules) => Number(rules.ligamagicId));
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.sort((a, b) => a - b)).toEqual([1, ...Array.from({ length: 35 }, (_, i) => i + 3)]);
  });

  it("gives a budget only to the budget formats", () => {
    const budgets = Object.fromEntries(
      FORMAT_RULES.filter((rules) => rules.budgetCap !== undefined).map((rules) => [rules.label, rules.budgetCap]),
    );
    expect(budgets).toEqual({
      "Commander 10": 10,
      "Commander 250": 250,
      "Commander 300": 300,
      "Commander 500": 500,
      "Duel Commander 500": 500,
    });
  });

  it("gives a card count only to formats with a commander, all of them singleton", () => {
    const withCount = FORMAT_RULES.filter((rules) => rules.cardCountCap !== undefined);
    expect(withCount.every((rules) => rules.singleton)).toBe(true);
    expect(formatById("6")?.cardCountCap).toBe(59); // Brawl
    expect(formatById("29")?.cardCountCap).toBe(59); // Oathbreaker
    expect(formatById("19")?.cardCountCap).toBe(49); // Tiny Leaders
    expect(formatById("1")?.cardCountCap).toBeUndefined(); // Standard
    expect(formatById("1")?.singleton).toBe(false);
  });

  it("finds a format by LigaMagic's label, case and spacing aside", () => {
    expect(formatByLabel("  duel commander 500 ")).toBe(formatById("31"));
    expect(formatByLabel("Commander 500 Duel")).toBe(formatById("31"));
    expect(formatByLabel("Nope")).toBeUndefined();
  });
});

describe("validateDeck", () => {
  const card = (name: string, quantity: number, price: number): DeckCard => ({
    id: name,
    name,
    quantity,
    zone: "mainDeck",
    pageLowestPrice: price,
    pageImageUrl: undefined,
    pageManaCostSymbols: undefined,
    pageNamePt: undefined,
    enrichment: undefined,
    enrichmentStatus: "unavailable",
  });

  it("checks budget against the format's own cap", () => {
    const result = validateDeck([card("A", 1, 260)], formatById("30")!);
    expect(result.budget).toMatchObject({ cap: 250, isOverCap: true, overAmount: 10 });
    expect(result.cardCount).toMatchObject({ cap: 99, total: 1 });
  });

  it("returns an unchecked value and card total for a format without caps", () => {
    const result = validateDeck([card("A", 4, 260), { ...card("Island", 20, 0.5), name: "Island" }, { ...card("B", 3, 10), zone: "sideboard" }, { ...card("C", 1, 99), zone: "maybeboard" }], formatById("3")!);
    expect(result.budget).toBeUndefined();
    expect(result.cardCount).toBeUndefined();
    // Value: Main Deck (basic lands included) and Sideboard, not Maybeboard.
    expect(result.value?.total).toBeCloseTo(4 * 260 + 20 * 0.5 + 3 * 10);
    // Card total: the deck's own slots, not Sideboard or Maybeboard.
    expect(result.deckCards).toBe(24);
  });

  it("returns no plain totals where the format validates them", () => {
    const result = validateDeck([card("A", 1, 260)], formatById("30")!);
    expect(result.value).toBeUndefined();
    expect(result.deckCards).toBeUndefined();
  });
});

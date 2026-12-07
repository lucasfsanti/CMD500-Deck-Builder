import { describe, expect, it } from "vitest";
import { checkLegality } from "./check-legality";
import type { DeckCard } from "../deck/types";
import { formatById } from "../format/formats";

function card(
  name: string,
  zone: DeckCard["zone"],
  overrides: Partial<DeckCard> = {},
): DeckCard {
  return {
    id: name,
    name,
    quantity: 1,
    zone,
    pageLowestPrice: 1,
    pageImageUrl: undefined,
    pageManaCostSymbols: undefined,
    pageNamePt: undefined,
    enrichment: {
      name,
      typeLine: "Creature",
      colorIdentity: [],
      cmc: 1,
      layout: "normal",
      legalInCommander: true,
      scryfallId: name,
      imageUrl: undefined,
      faceManaCosts: undefined,
    },
    enrichmentStatus: "ok",
    ...overrides,
  };
}

describe("checkLegality — Commander 500 (task 6.2)", () => {
  it("flags a card Scryfall marks as banned in Commander", () => {
    const cards = [
      card("Balance", "mainDeck", {
        enrichment: {
          name: "Balance",
          typeLine: "Sorcery",
          colorIdentity: ["W"],
          cmc: 1,
          layout: "normal",
          legalInCommander: false,
          scryfallId: "balance",
          imageUrl: undefined,
          faceManaCosts: undefined,
        },
      }),
    ];
    const result = checkLegality(cards, formatById("35")!);
    expect(result.status).toBe("ok");
    expect(result.illegalCardIds.has("Balance")).toBe(true);
  });

  it("does not flag a legal card", () => {
    const cards = [card("Sol Ring", "mainDeck")];
    const result = checkLegality(cards, formatById("35")!);
    expect(result.illegalCardIds.size).toBe(0);
  });
});

describe("checkLegality — Commander 500 Duel (task 6.3)", () => {
  it("flags a banned-in-deck card across any zone", () => {
    const cards = [card("Sol Ring", "mainDeck")];
    const result = checkLegality(cards, formatById("31")!);
    expect(result.illegalCardIds.has("Sol Ring")).toBe(true);
  });

  it("flags a banned-as-commander-only card when it is placed in Comandante", () => {
    const cards = [card("Edgar Markov", "comandante")];
    const result = checkLegality(cards, formatById("31")!);
    expect(result.illegalCardIds.has("Edgar Markov")).toBe(true);
  });

  it("does not flag a banned-as-commander-only card when it is in Main Deck instead", () => {
    const cards = [card("Edgar Markov", "mainDeck")];
    const result = checkLegality(cards, formatById("31")!);
    expect(result.illegalCardIds.has("Edgar Markov")).toBe(false);
  });

  it("flags the banned-as-companion card regardless of zone", () => {
    const cards = [card("Lutri, the Spellchaser", "maybeboard")];
    const result = checkLegality(cards, formatById("31")!);
    expect(result.illegalCardIds.has("Lutri, the Spellchaser")).toBe(true);
  });
});

describe("checkLegality deck-level illegal count (task 6.5)", () => {
  it("reflects flags across multiple zones in a single count", () => {
    // Sol Ring (mainDeck) and Mana Crypt (maybeboard) are both banned-in-deck
    // under Commander 500 Duel — a fixture with two banned cards in
    // different zones, per the format-legality spec's scenario.
    const cards = [
      card("Sol Ring", "mainDeck"),
      card("Mana Crypt", "maybeboard"),
      card("Lightning Bolt", "mainDeck"),
    ];
    const result = checkLegality(cards, formatById("31")!);
    expect(result.illegalCardIds.size).toBe(2);
    expect(result.illegalCardIds.has("Sol Ring")).toBe(true);
    expect(result.illegalCardIds.has("Mana Crypt")).toBe(true);
    expect(result.illegalCardIds.has("Lightning Bolt")).toBe(false);
  });
});

describe("checkLegality — same card differs by format", () => {
  it("a card absent from the Commander banlist but present on the Duel Commander banlist is illegal only under Commander 500 Duel", () => {
    // Sol Ring is legal in Commander (per Scryfall) but banned-in-deck under Duel Commander.
    const cards = [card("Sol Ring", "mainDeck")];
    expect(checkLegality(cards, formatById("35")!).illegalCardIds.has("Sol Ring")).toBe(false);
    expect(checkLegality(cards, formatById("31")!).illegalCardIds.has("Sol Ring")).toBe(true);
  });
});

describe("checkLegality degraded mode (task 6.6)", () => {
  it("reports 'unknown' for Commander 500 when a card's enrichment is unavailable, rather than showing zero illegal cards", () => {
    const cards = [card("Mystery", "mainDeck", { enrichment: undefined, enrichmentStatus: "unavailable" })];
    const result = checkLegality(cards, formatById("35")!);
    expect(result.status).toBe("unknown");
  });

  it("also reports 'unknown' while a card's enrichment is still pending, not just once it gives up", () => {
    // Otherwise the panel could briefly show a confident 0-illegal-cards
    // result before every card in the deck has actually been checked.
    const cards = [card("Still Loading", "mainDeck", { enrichment: undefined, enrichmentStatus: "pending" })];
    const result = checkLegality(cards, formatById("35")!);
    expect(result.status).toBe("unknown");
  });

  it("Commander 500 Duel is unaffected by the same Scryfall outage, since it uses the bundled dataset", () => {
    const cards = [card("Mystery", "mainDeck", { enrichment: undefined, enrichmentStatus: "unavailable" })];
    const result = checkLegality(cards, formatById("31")!);
    expect(result.status).toBe("ok");
  });
});

describe("checkLegality — every LigaMagic format (all-ligamagic-formats)", () => {
  const withLegalities = (name: string, legalities: Record<string, string>) =>
    card(name, "mainDeck", { enrichment: { ...card(name, "mainDeck").enrichment!, legalities } });

  it("reads Scryfall's legality for the deck's own format", () => {
    const cards = [withLegalities("Mox Opal", { modern: "banned", legacy: "legal", pauper: "not_legal" }), withLegalities("Ponder", { modern: "not_legal", legacy: "legal", pauper: "legal" })];
    expect([...checkLegality(cards, formatById("3")!).illegalCardIds]).toEqual(["Mox Opal", "Ponder"]);
    expect([...checkLegality(cards, formatById("4")!).illegalCardIds]).toEqual([]);
    expect([...checkLegality(cards, formatById("15")!).illegalCardIds]).toEqual(["Mox Opal"]);
  });

  it("allows a restricted card", () => {
    const cards = [withLegalities("Black Lotus", { vintage: "restricted" })];
    expect(checkLegality(cards, formatById("5")!).illegalCardIds.size).toBe(0);
  });

  it("checks the budget Commander versions against Commander's legality", () => {
    const cards = [withLegalities("Balance", { commander: "banned" })];
    for (const id of ["9", "30", "34", "35", "37"]) {
      expect(checkLegality(cards, formatById(id)!).illegalCardIds.has("Balance")).toBe(true);
    }
  });

  it("reports a format with no legality data as unchecked, flagging nothing", () => {
    const cards = [withLegalities("Balance", { commander: "banned" })];
    const result = checkLegality(cards, formatById("22")!);
    expect(result.status).toBe("unchecked");
    expect(result.illegalCardIds.size).toBe(0);
  });

  it("stays unknown while a card's Scryfall data is unresolved, in any Scryfall format", () => {
    const cards = [card("Ponder", "mainDeck", { enrichmentStatus: "unavailable", enrichment: undefined })];
    expect(checkLegality(cards, formatById("21")!).status).toBe("unknown");
  });
});

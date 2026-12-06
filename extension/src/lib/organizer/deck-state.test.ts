import { describe, expect, it } from "vitest";
import { addCard, isDeckDirty, moveCard, setCardQuantity, setCardPrice, removeCard, reorderWithinGroup, clearCustomOrder } from "./deck-state";
import type { DeckCard } from "../deck/types";

function card(id: string, zone: DeckCard["zone"], quantity = 1): DeckCard {
  return {
    id,
    name: id,
    quantity,
    zone,
    pageLowestPrice: 1,
    pageImageUrl: undefined,
    pageManaCostSymbols: undefined,
    pageNamePt: undefined,
    enrichmentStatus: "pending",
    enrichment: undefined,
  };
}

describe("moveCard (task 4.3)", () => {
  it("moves a card from Maybeboard to Main Deck", () => {
    const cards = [card("a", "maybeboard")];
    const result = moveCard(cards, "a", "mainDeck");
    expect(result.error).toBeUndefined();
    expect(result.cards.find((c) => c.id === "a")?.zone).toBe("mainDeck");
  });

  it("carries a card's Sideboard origin through moves out of and back into Maybeboard", () => {
    const cards: DeckCard[] = [{ ...card("a", "maybeboard"), fromSideboard: true }];
    const toMain = moveCard(cards, "a", "mainDeck").cards;
    expect(toMain[0]).toMatchObject({ zone: "mainDeck", fromSideboard: true });
    const back = moveCard(toMain, "a", "maybeboard").cards;
    expect(back[0]).toMatchObject({ zone: "maybeboard", fromSideboard: true });
  });

  it("leaves the deck unchanged when the card id does not exist", () => {
    const cards = [card("a", "maybeboard")];
    const result = moveCard(cards, "missing", "mainDeck");
    expect(result.error).toBeDefined();
    expect(result.cards).toBe(cards);
  });

  it("is a no-op when dropped on the card's current zone", () => {
    const cards = [card("a", "mainDeck")];
    const result = moveCard(cards, "a", "mainDeck");
    expect(result.cards).toBe(cards);
  });
});

describe("moveCard commander cardinality (task 4.4)", () => {
  it("rejects a second card dropped into an occupied Comandante zone", () => {
    const cards = [card("existing", "comandante"), card("challenger", "mainDeck")];
    const result = moveCard(cards, "challenger", "comandante");

    expect(result.error).toMatch(/já tem um comandante/i);
    expect(result.cards.find((c) => c.id === "challenger")?.zone).toBe("mainDeck");
  });

  it("allows a card into an empty Comandante Parceiro zone", () => {
    const cards = [card("primary", "comandante"), card("partner", "mainDeck")];
    const result = moveCard(cards, "partner", "comandanteParceiro");

    expect(result.error).toBeUndefined();
    expect(result.cards.find((c) => c.id === "partner")?.zone).toBe("comandanteParceiro");
  });

  it("rejects a second card dropped into an occupied Comandante Parceiro zone", () => {
    const cards = [
      card("primary", "comandante"),
      card("partner", "comandanteParceiro"),
      card("challenger", "mainDeck"),
    ];
    const result = moveCard(cards, "challenger", "comandanteParceiro");
    expect(result.error).toBeDefined();
  });

  it("allows the occupant itself to be re-dropped without triggering the occupancy check", () => {
    const cards = [card("existing", "comandante")];
    const result = moveCard(cards, "existing", "comandante");
    expect(result.error).toBeUndefined();
  });
});

describe("setCardQuantity (task 4.5)", () => {
  it("updates a card's quantity", () => {
    const cards = [card("a", "mainDeck", 1)];
    const updated = setCardQuantity(cards, "a", 4);
    expect(updated.find((c) => c.id === "a")?.quantity).toBe(4);
  });

  it("clamps a negative quantity to zero rather than going negative", () => {
    const cards = [card("a", "mainDeck", 1)];
    const updated = setCardQuantity(cards, "a", -3);
    expect(updated.find((c) => c.id === "a")?.quantity).toBe(0);
  });

  it("does not change a card's zone when its quantity is edited", () => {
    const cards = [card("a", "maybeboard", 1)];
    const updated = setCardQuantity(cards, "a", 5);
    expect(updated.find((c) => c.id === "a")?.zone).toBe("maybeboard");
  });
});

describe("setCardPrice", () => {
  it("updates a card's price", () => {
    const cards = [card("a", "mainDeck")];
    const updated = setCardPrice(cards, "a", 7.5);
    expect(updated.find((c) => c.id === "a")?.pageLowestPrice).toBe(7.5);
  });

  it("rejects a negative price, leaving the deck unchanged", () => {
    const cards = [card("a", "mainDeck")];
    const updated = setCardPrice(cards, "a", -1);
    expect(updated).toBe(cards);
  });

  it("rejects a NaN price, leaving the deck unchanged", () => {
    const cards = [card("a", "mainDeck")];
    const updated = setCardPrice(cards, "a", Number.NaN);
    expect(updated).toBe(cards);
  });

  it("marks a typed price as manual, and clearing it drops the mark", () => {
    const priced = setCardPrice([card("a", "mainDeck")], "a", 9);
    expect(priced[0]?.manualPrice).toBe(true);
    const cleared = setCardPrice(priced, "a", undefined);
    expect(cleared[0]?.pageLowestPrice).toBeUndefined();
    expect(cleared[0] && "manualPrice" in cleared[0]).toBe(false);
  });

  it("sets a price on a card whose price was previously undefined", () => {
    const cards = [{ ...card("a", "mainDeck"), pageLowestPrice: undefined }];
    const updated = setCardPrice(cards, "a", 12);
    expect(updated.find((c) => c.id === "a")?.pageLowestPrice).toBe(12);
  });
});

describe("reorderWithinGroup", () => {
  it("stamps rank onto every card in the given sequence", () => {
    const cards = [card("a", "mainDeck"), card("b", "mainDeck"), card("c", "mainDeck")];
    const updated = reorderWithinGroup(cards, "type", "Creature", ["c", "a", "b"]);
    expect(updated.find((c) => c.id === "c")?.customOrder).toEqual({ axis: "type", groupKey: "Creature", rank: 0 });
    expect(updated.find((c) => c.id === "a")?.customOrder).toEqual({ axis: "type", groupKey: "Creature", rank: 1 });
    expect(updated.find((c) => c.id === "b")?.customOrder).toEqual({ axis: "type", groupKey: "Creature", rank: 2 });
  });

  it("leaves cards outside the given group/ids untouched", () => {
    const cards = [card("a", "mainDeck"), card("b", "mainDeck")];
    const updated = reorderWithinGroup(cards, "type", "Creature", ["a"]);
    expect(updated.find((c) => c.id === "b")?.customOrder).toBeUndefined();
  });

  it("overwrites a previous custom order when called again with a different sequence", () => {
    const cards = [card("a", "mainDeck"), card("b", "mainDeck")];
    const first = reorderWithinGroup(cards, "type", "Creature", ["a", "b"]);
    const second = reorderWithinGroup(first, "type", "Creature", ["b", "a"]);
    expect(second.find((c) => c.id === "b")?.customOrder?.rank).toBe(0);
    expect(second.find((c) => c.id === "a")?.customOrder?.rank).toBe(1);
  });
});

describe("clearCustomOrder", () => {
  it("strips customOrder from every card, regardless of which axis/group it was set under", () => {
    const cards = [
      { ...card("a", "mainDeck"), customOrder: { axis: "type" as const, groupKey: "Creature", rank: 0 } },
      { ...card("b", "mainDeck"), customOrder: { axis: "color" as const, groupKey: "Blue", rank: 3 } },
      card("c", "mainDeck"),
    ];
    const updated = clearCustomOrder(cards);
    expect(updated.every((c) => c.customOrder === undefined)).toBe(true);
  });
});

describe("removeCard", () => {
  it("removes the matching card", () => {
    const cards = [card("a", "mainDeck"), card("b", "mainDeck")];
    const updated = removeCard(cards, "a");
    expect(updated.find((c) => c.id === "a")).toBeUndefined();
  });

  it("leaves other cards untouched", () => {
    const cards = [card("a", "mainDeck"), card("b", "maybeboard")];
    const updated = removeCard(cards, "a");
    expect(updated).toEqual([card("b", "maybeboard")]);
  });

  it("is a no-op for an unknown id", () => {
    const cards = [card("a", "mainDeck")];
    const updated = removeCard(cards, "missing");
    expect(updated).toEqual(cards);
  });
});

describe("addCard (card-search: user adds a search result to a chosen zone)", () => {
  const added = (name: string) => ({ ...card(`added-${name}`, "mainDeck"), name, pageLowestPrice: undefined });

  it("adds a new card to the chosen zone with quantity 1", () => {
    const outcome = addCard([card("Sol Ring", "mainDeck")], added("Ponder"), "maybeboard");
    expect(outcome.kind).toBe("added");
    expect(outcome.cards.at(-1)).toMatchObject({ id: "added-Ponder", name: "Ponder", zone: "maybeboard", quantity: 1 });
  });

  it("keeps a single copy of a non-basic card already in the deck, in any zone", () => {
    const deck = [card("Sol Ring", "maybeboard")];
    const outcome = addCard(deck, added("sol ring"), "mainDeck");
    expect(outcome).toEqual({ kind: "duplicate", cards: deck, message: "sol ring já está no deck." });
  });

  it("outside singleton formats, adds a copy of a card already in that zone (all-ligamagic-formats)", () => {
    const deck = [card("Lightning Bolt", "mainDeck", 3)];
    const outcome = addCard(deck, added("Lightning Bolt"), "mainDeck", false);
    expect(outcome.kind === "added" && outcome.cardId).toBe("Lightning Bolt");
    expect(outcome.cards).toHaveLength(1);
    expect(outcome.cards[0]?.quantity).toBe(4);
  });

  it("outside singleton formats, adds a card in another zone as its own entry", () => {
    const deck = [card("Lightning Bolt", "mainDeck", 4)];
    const outcome = addCard(deck, added("Lightning Bolt"), "maybeboard", false);
    expect(outcome.kind).toBe("added");
    expect(outcome.cards).toHaveLength(2);
    expect(outcome.cards.at(-1)).toMatchObject({ zone: "maybeboard", quantity: 1 });
  });

  it("gives a basic land already in that zone one more copy", () => {
    const deck = [{ ...card("forest", "mainDeck", 10), name: "Forest" }];
    const outcome = addCard(deck, added("Forest"), "mainDeck");
    expect(outcome.kind === "added" && outcome.cardId).toBe("forest");
    expect(outcome.cards).toHaveLength(1);
    expect(outcome.cards[0]?.quantity).toBe(11);
  });

  it("adds a basic land to another zone as its own entry", () => {
    const deck = [{ ...card("forest", "mainDeck", 10), name: "Forest" }];
    const outcome = addCard(deck, added("Forest"), "maybeboard");
    expect(outcome.cards).toHaveLength(2);
  });

  it.each(["comandante", "comandanteParceiro"] as const)("rejects a card for a full %s zone with the organizer's message", (zone) => {
    const deck = [card("Xyris", zone)];
    const outcome = addCard(deck, added("Atraxa"), zone);
    expect(outcome.kind).toBe("rejected");
    expect(outcome.cards).toBe(deck);
    expect(outcome.kind === "rejected" && outcome.message).toBe(moveCard([...deck, card("Atraxa", "mainDeck")], "Atraxa", zone).error);
  });

  it("fills an empty commander zone", () => {
    const outcome = addCard([], added("Xyris"), "comandante");
    expect(outcome.kind).toBe("added");
    expect(outcome.cards[0]?.zone).toBe("comandante");
  });
});

describe("isDeckDirty (ligamagic-deck-save: unsaved changes are tracked)", () => {
  const deck = () => [card("Sol Ring", "mainDeck"), { ...card("forest", "mainDeck", 10), name: "Forest" }, { ...card("Ponder", "maybeboard"), fromSideboard: true as const }];

  it("is clean for a fresh capture", () => {
    expect(isDeckDirty(deck(), deck())).toBe(false);
  });

  it("counts a move, an add, a quantity change and a removal", () => {
    expect(isDeckDirty(deck(), moveCard(deck(), "Sol Ring", "maybeboard").cards)).toBe(true);
    expect(isDeckDirty(deck(), [...deck(), card("Brainstorm", "mainDeck")])).toBe(true);
    expect(isDeckDirty(deck(), setCardQuantity(deck(), "forest", 11))).toBe(true);
    expect(isDeckDirty(deck(), removeCard(deck(), "Sol Ring"))).toBe(true);
  });

  it("counts a Sideboard-origin card moving out of Maybeboard", () => {
    expect(isDeckDirty(deck(), moveCard(deck(), "Ponder", "mainDeck").cards)).toBe(true);
  });

  it("ignores manual prices, reorders and enrichment", () => {
    expect(isDeckDirty(deck(), setCardPrice(deck(), "Sol Ring", 99))).toBe(false);
    expect(isDeckDirty(deck(), reorderWithinGroup(deck(), "type", "Artefato", ["Sol Ring"]))).toBe(false);
    expect(isDeckDirty(deck(), [...deck()].reverse().map((c) => ({ ...c, enrichmentStatus: "ok" as const })))).toBe(false);
  });

  it("is clean again when an edit is undone", () => {
    const moved = moveCard(deck(), "Sol Ring", "maybeboard").cards;
    expect(isDeckDirty(deck(), moveCard(moved, "Sol Ring", "mainDeck").cards)).toBe(false);
  });
});

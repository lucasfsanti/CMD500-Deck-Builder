import { describe, expect, it } from "vitest";
import { dropFeedback, isInsertAfter, resolveDropZone, resolveDragOutcome } from "./resolve-drop";
import type { DeckCard } from "../deck/types";

describe("resolveDropZone (verification finding #4a: drop outside any zone)", () => {
  it("resolves a recognized zone id", () => {
    expect(resolveDropZone({ over: { id: "maybeboard" } })).toBe("maybeboard");
  });

  it("returns undefined when dropped outside any droppable (over is null)", () => {
    expect(resolveDropZone({ over: null })).toBeUndefined();
  });

  it("returns undefined when the drop target's id isn't a recognized zone", () => {
    expect(resolveDropZone({ over: { id: "not-a-zone" } })).toBeUndefined();
  });
});

function card(id: string, typeLine: string, zone: DeckCard["zone"] = "mainDeck", cmc = 1): DeckCard {
  return {
    id,
    name: id,
    quantity: 1,
    zone,
    pageLowestPrice: 1,
    pageImageUrl: undefined,
    pageManaCostSymbols: undefined,
    pageNamePt: undefined,
    enrichmentStatus: "ok",
    enrichment: {
      name: id,
      typeLine,
      colorIdentity: [],
      cmc,
      layout: "normal",
      legalInCommander: true,
      scryfallId: id,
      imageUrl: undefined,
      faceManaCosts: undefined,
    },
  };
}

describe("resolveDragOutcome (custom-group-order)", () => {
  it("resolves a drop onto a recognized zone id as a move, unchanged from resolveDropZone", () => {
    const cards = [card("a", "Creature", "mainDeck")];
    const outcome = resolveDragOutcome(
      { active: { id: "a" }, over: { id: "maybeboard" } },
      cards,
      "type",
      "cmc",
      "en",
    );
    expect(outcome).toEqual({ kind: "move", cardId: "a", toZone: "maybeboard" });
  });

  it("resolves a no-op when dropped outside any recognized target", () => {
    const cards = [card("a", "Creature", "mainDeck")];
    const outcome = resolveDragOutcome({ active: { id: "a" }, over: null }, cards, "type", "cmc", "en");
    expect(outcome).toEqual({ kind: "noop" });
  });

  it("resolves a drop onto a card of another group in a different zone as a plain zone move", () => {
    const cards = [card("a", "Sorcery", "maybeboard"), card("b", "Creature", "mainDeck")];
    const outcome = resolveDragOutcome({ active: { id: "a" }, over: { id: "b" } }, cards, "type", "cmc", "en");
    expect(outcome).toEqual({ kind: "move", cardId: "a", toZone: "mainDeck" });
  });

  it("resolves a drop onto another card in the same zone and same group as a reorder", () => {
    const cards = [
      card("a", "Creature", "mainDeck", 1),
      card("b", "Creature", "mainDeck", 2),
      card("c", "Creature", "mainDeck", 3),
    ];
    // Dragging "a" (currently first, by ascending CMC) onto "c" (currently last).
    const outcome = resolveDragOutcome({ active: { id: "a" }, over: { id: "c" } }, cards, "type", "cmc", "en");
    expect(outcome).toEqual({
      kind: "reorder",
      groupingAxis: "type",
      groupKey: "Creature",
      orderedCardIds: ["b", "c", "a"],
    });
  });

  it("resolves a no-op when dropped onto a card in the same zone but a different group", () => {
    const cards = [card("a", "Creature", "mainDeck"), card("b", "Instant", "mainDeck")];
    const outcome = resolveDragOutcome({ active: { id: "a" }, over: { id: "b" } }, cards, "type", "cmc", "en");
    expect(outcome).toEqual({ kind: "noop" });
  });

  it("resolves a no-op when dropped onto itself", () => {
    const cards = [card("a", "Creature", "mainDeck")];
    const outcome = resolveDragOutcome({ active: { id: "a" }, over: { id: "a" } }, cards, "type", "cmc", "en");
    expect(outcome).toEqual({ kind: "noop" });
  });

  it("resolves a no-op when the dragged or target card can't be found", () => {
    const cards = [card("a", "Creature", "mainDeck")];
    expect(
      resolveDragOutcome({ active: { id: "a" }, over: { id: "missing" } }, cards, "type", "cmc", "en"),
    ).toEqual({ kind: "noop" });
    expect(
      resolveDragOutcome({ active: { id: "missing" }, over: { id: "a" } }, cards, "type", "cmc", "en"),
    ).toEqual({ kind: "noop" });
  });
});

describe("dropFeedback (mid-drag feedback over a card)", () => {
  const elf = card("elf", "Creature — Elf");
  const bird = card("bird", "Creature — Bird");
  const bolt = card("bolt", "Instant");
  const maybe = card("maybe", "Sorcery", "maybeboard");
  const commander = card("cmd", "Legendary Creature — Leviathan", "comandante");

  it("a card of another zone: the dragged card would move into that zone", () => {
    expect(dropFeedback(elf, maybe, "type")).toEqual({ kind: "move", toZone: "maybeboard" });
    expect(dropFeedback(elf, commander, "type")).toEqual({ kind: "move", toZone: "comandante" });
  });

  it("a card of another group in the same zone: blocked, naming that group", () => {
    expect(dropFeedback(elf, bolt, "type")).toEqual({ kind: "blocked", zone: "mainDeck", groupKey: "Instant" });
  });

  it("a card of the same group, the card itself, or nothing: no extra feedback", () => {
    expect(dropFeedback(elf, bird, "type")).toEqual({ kind: "none" });
    expect(dropFeedback(elf, elf, "type")).toEqual({ kind: "none" });
    expect(dropFeedback(elf, undefined, "type")).toEqual({ kind: "none" });
    expect(dropFeedback(undefined, bolt, "type")).toEqual({ kind: "none" });
  });

  it("follows the grouping axis: by mana value, a creature and an instant of equal CMC share a group", () => {
    expect(dropFeedback(elf, bolt, "cmc")).toEqual({ kind: "none" });
  });
});

describe("a card dropped on its own group in another zone lands at the gap", () => {
  const a = card("a", "Creature — Elf", "mainDeck", 1);
  const b = card("b", "Creature — Bird", "mainDeck", 2);
  const c = card("c", "Creature — Wolf", "mainDeck", 3);
  const bolt = card("bolt", "Instant", "mainDeck", 1);
  const maybeElf = card("maybeElf", "Creature — Elf", "maybeboard", 5);
  const maybeSpell = card("maybeSpell", "Sorcery", "maybeboard", 1);
  const deck = [a, b, c, bolt, maybeElf, maybeSpell];
  const drop = (from: string, onto: string, after = false) =>
    resolveDragOutcome({ active: { id: from }, over: { id: onto } }, deck, "type", "cmc", "en", after);

  it("before the card it is over", () => {
    expect(drop("maybeElf", "b")).toEqual({
      kind: "move",
      cardId: "maybeElf",
      toZone: "mainDeck",
      place: { groupingAxis: "type", groupKey: "Creature", orderedCardIds: ["a", "maybeElf", "b", "c"] },
    });
  });

  it("after it, when past its middle", () => {
    expect(drop("maybeElf", "c", true)).toMatchObject({ place: { orderedCardIds: ["a", "b", "c", "maybeElf"] } });
  });

  it("another group there: a plain move, sorted into its own group", () => {
    expect(drop("maybeSpell", "a")).toEqual({ kind: "move", cardId: "maybeSpell", toZone: "mainDeck" });
  });

  it("onto the Comandante: a plain move (a one-card zone)", () => {
    const commander = card("cmd", "Legendary Creature — Elf", "comandante");
    expect(
      resolveDragOutcome({ active: { id: "maybeElf" }, over: { id: "cmd" } }, [...deck, commander], "type", "cmc", "en"),
    ).toEqual({ kind: "move", cardId: "maybeElf", toZone: "comandante" });
  });

  it("the preview opens the gap at the same place", () => {
    expect(dropFeedback(maybeElf, b, "type")).toEqual({ kind: "move", toZone: "mainDeck", gap: { cardId: "b", after: false } });
    expect(dropFeedback(maybeElf, c, "type", true)).toEqual({ kind: "move", toZone: "mainDeck", gap: { cardId: "c", after: true } });
    expect(dropFeedback(maybeSpell, a, "type")).toEqual({ kind: "move", toZone: "mainDeck" });
  });
});

describe("isInsertAfter", () => {
  const over = { top: 100, left: 100, width: 200, height: 30 };
  it("List view: below the middle of the target is after", () => {
    expect(isInsertAfter({ top: 110, left: 100, width: 200, height: 30 }, over, false)).toBe(true);
    expect(isInsertAfter({ top: 90, left: 100, width: 200, height: 30 }, over, false)).toBe(false);
  });
  it("Visual view: right of the middle is after", () => {
    expect(isInsertAfter({ top: 100, left: 150, width: 200, height: 30 }, over, true)).toBe(true);
    expect(isInsertAfter(null, over, true)).toBe(false);
  });
});

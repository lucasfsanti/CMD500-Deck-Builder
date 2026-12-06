import { describe, expect, it } from "vitest";
import { formatLine } from "./generate-decklist";
import type { DeckCard } from "../deck/types";

describe("formatLine (used by the save hand-off to LigaMagic's editor)", () => {
  it("writes `<quantity> <English name>`", () => {
    const card = { id: "a", name: "Sol Ring", pageNamePt: "Anel Solar", quantity: 2, zone: "mainDeck" } as DeckCard;
    expect(formatLine(card)).toBe("2 Sol Ring");
  });
});

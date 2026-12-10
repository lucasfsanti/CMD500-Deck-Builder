import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import type { DeckCard } from "../../lib/deck/types";
import { calculateBudget, calculateDeckValue } from "../../lib/budget/calculate-budget";
import { calculateCardCount } from "../../lib/organizer/calculate-card-count";
import { DeckTotals } from "./DeckTotals";

function card(price: number | undefined, quantity = 1): DeckCard {
  return {
    id: String(Math.random()),
    name: "Card",
    quantity,
    zone: "mainDeck",
    pageLowestPrice: price,
    pageImageUrl: undefined,
    pageManaCostSymbols: undefined,
    pageNamePt: undefined,
    enrichment: undefined,
    enrichmentStatus: "pending",
  };
}

const tip = (el: Element | null | undefined) =>
  Array.from(el?.querySelectorAll(".lmde-total__tip-line") ?? []).map((l) => l.textContent);

describe("DeckTotals", () => {
  it("colors a total within its cap green, with its share of the cap on hover", () => {
    const { container } = render(
      <DeckTotals budget={calculateBudget([card(480)], 500)} cardCount={calculateCardCount([card(1, 90)], 100)} />,
    );
    const [value, count] = Array.from(container.querySelectorAll(".lmde-total")) as [Element, Element];
    expect(value.classList.contains("lmde-total--ok")).toBe(true);
    expect(value.querySelector(".lmde-total__amount")?.textContent).toBe("R$480,00");
    expect(tip(value)).toEqual(["96% do limite de R$500,00", "R$20,00 restantes"]);
    expect(count.textContent).toContain("90cartas");
    expect(tip(count)).toEqual(["90% do limite de 100 cartas", "10 restantes"]);
    // No dial: only the color says whether it fits.
    expect(container.querySelector("svg")).toBeNull();
  });

  it("colors a total above its cap red and says by how much", () => {
    const { container } = render(<DeckTotals budget={calculateBudget([card(540), card(undefined)], 500)} />);
    const value = container.querySelector(".lmde-total")!;
    expect(value.classList.contains("lmde-total--over")).toBe(true);
    expect(tip(value)).toEqual(["108% do limite de R$500,00", "R$40,00 acima do limite", "1 carta sem preço"]);
  });

  it("shows a plain total for a format with no cap", () => {
    const { container } = render(<DeckTotals value={calculateDeckValue([card(10)])} deckCards={1} />);
    const totals = Array.from(container.querySelectorAll(".lmde-total"));
    expect(totals.every((t) => t.classList.contains("lmde-total--neutral"))).toBe(true);
    expect(totals[1]?.textContent).toContain("1carta");
  });
});

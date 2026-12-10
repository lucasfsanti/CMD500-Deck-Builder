import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import type { DeckCard } from "../../lib/deck/types";
import { calculateBudget, calculateDeckValue } from "../../lib/budget/calculate-budget";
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
  it("colors a value within the budget green, with its share of the budget on hover", () => {
    const { container } = render(<DeckTotals budget={calculateBudget([card(480)], 500)} />);
    const totals = container.querySelectorAll(".lmde-total");
    expect(totals).toHaveLength(1);
    const value = totals[0]!;
    expect(value.classList.contains("lmde-total--ok")).toBe(true);
    expect(value.querySelector(".lmde-total__amount")?.textContent).toBe("R$480,00");
    expect(tip(value)).toEqual(["96% do limite de R$500,00", "R$20,00 restantes"]);
    // No dial: only the color says whether it fits.
    expect(container.querySelector("svg")).toBeNull();
  });

  it("colors a total above its cap red and says by how much", () => {
    const { container } = render(<DeckTotals budget={calculateBudget([card(540), card(undefined)], 500)} />);
    const value = container.querySelector(".lmde-total")!;
    expect(value.classList.contains("lmde-total--over")).toBe(true);
    expect(tip(value)).toEqual(["108% do limite de R$500,00", "R$40,00 acima do limite", "1 carta sem preço"]);
  });

  it("shows a plain value for a format with no budget", () => {
    const { container } = render(<DeckTotals value={calculateDeckValue([card(10)])} />);
    const totals = Array.from(container.querySelectorAll(".lmde-total"));
    expect(totals).toHaveLength(1);
    expect(totals[0]?.classList.contains("lmde-total--neutral")).toBe(true);
    expect(totals[0]?.textContent).toContain("R$10,00");
  });
});

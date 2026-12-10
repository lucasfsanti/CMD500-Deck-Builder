import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import type { DeckCard } from "../../lib/deck/types";
import { DeckSkeleton } from "./DeckSkeleton";

function card(id: string, zone: DeckCard["zone"], quantity = 1): DeckCard {
  return {
    id,
    name: id,
    quantity,
    zone,
    pageLowestPrice: undefined,
    pageImageUrl: undefined,
    pageManaCostSymbols: undefined,
    pageNamePt: undefined,
    enrichment: undefined,
    enrichmentStatus: "pending",
  };
}

describe("DeckSkeleton", () => {
  it("announces what is loading", () => {
    render(<DeckSkeleton cards={[]} message="Lendo este deck…" />);
    expect(screen.getByRole("status").textContent).toBe("Lendo este deck…");
  });

  it("shows the zones' real counts and one placeholder row per Main Deck card", () => {
    const cards = [
      card("commander", "comandante"),
      card("a", "mainDeck"),
      card("b", "mainDeck"),
      card("forest", "mainDeck", 12),
      card("side", "sideboard", 2),
    ];
    const { container } = render(<DeckSkeleton cards={cards} message="Carregando as cartas…" />);

    const counts = [...container.querySelectorAll(".lmde-zone__count")].map((el) => el.textContent);
    expect(counts).toEqual(["(14)", "(2)", "(0)"]);
    // Three Main Deck rows plus the commander's.
    expect(container.querySelectorAll(".lmde-skeleton__row")).toHaveLength(4);
    // No real card text before the cards are ready.
    expect(screen.queryByText("forest")).toBeNull();
  });

  it("gives Comandante and Comandante Parceiro a group each, as the deck does", () => {
    const cards = [card("commander", "comandante"), card("partner", "comandanteParceiro"), card("a", "mainDeck")];
    const { container } = render(<DeckSkeleton cards={cards} message="Carregando as cartas…" />);
    const groupRows = [...container.querySelectorAll(".lmde-zone__dropzone .lmde-group")].map(
      (group) => group.querySelectorAll(".lmde-skeleton__row").length,
    );
    expect(groupRows).toEqual([1, 1, 1]);
  });

  it("holds the toolbar's places: Filtros, Exibição and the named view selects, and search on a deck the user can edit", () => {
    const { container, rerender } = render(<DeckSkeleton cards={[]} message="Lendo este deck…" />);
    const toolbar = () => container.querySelector(".lmde-toolbar")!;
    expect(toolbar().getAttribute("aria-hidden")).toBe("true");
    expect(toolbar().textContent).toContain("Filtros");
    expect(toolbar().textContent).toContain("Exibição");
    expect([...toolbar().querySelectorAll(".lmde-tab__grouping-text")].map((el) => el.textContent)).toEqual([
      "Visualização",
      "Agrupar por",
      "Ordenar por",
    ]);
    // The placeholders can't be used: no select reachable by keyboard.
    for (const select of toolbar().querySelectorAll("select")) {
      expect(select.disabled).toBe(true);
      expect(select.tabIndex).toBe(-1);
    }
    expect(toolbar().querySelector(".lmde-search")).toBeNull();

    rerender(<DeckSkeleton cards={[]} message="Lendo este deck…" canEdit />);
    expect(toolbar().querySelector(".lmde-toolbar__end .lmde-search")).not.toBeNull();
  });

  it("shows placeholder counts and a default number of rows before the page is read", () => {
    const { container } = render(<DeckSkeleton cards={[]} message="Lendo este deck…" />);
    expect(container.querySelectorAll(".lmde-zone__count")).toHaveLength(0);
    expect(container.querySelectorAll(".lmde-skeleton__count")).toHaveLength(3);
    expect(container.querySelectorAll(".lmde-skeleton__row").length).toBeGreaterThan(0);
  });
});

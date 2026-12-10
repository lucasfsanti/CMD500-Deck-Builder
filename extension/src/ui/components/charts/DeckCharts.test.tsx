import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { useState } from "react";
import { DeckCharts } from "./DeckCharts";
import { EMPTY_DECK_FILTER, type DeckFilter } from "../../../lib/organizer/deck-filter";
import type { CardEnrichment, DeckCard, Zone } from "../../../lib/deck/types";

function card(name: string, enrichment: Partial<CardEnrichment>, quantity = 1, symbols?: string[], zone: Zone = "mainDeck"): DeckCard {
  return {
    id: name,
    name,
    quantity,
    zone,
    pageLowestPrice: 1,
    pageImageUrl: undefined,
    pageManaCostSymbols: symbols,
    pageNamePt: `${name} (pt)`,
    enrichment: {
      name,
      typeLine: "Creature — Elf",
      colorIdentity: ["G"],
      cmc: 2,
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

const DECK = [
  card("Elf", { producedMana: ["G"] }, 2, ["1", "G"]),
  card("Bear", {}, 1, ["1", "G"]),
  card("Counterspell", { typeLine: "Instant", colorIdentity: ["U"] }, 1, ["U", "U"]),
  card("Forest", { typeLine: "Basic Land — Forest", cmc: 0 }, 5),
  card("Island", { typeLine: "Basic Land — Island", colorIdentity: ["U"], cmc: 0, producedMana: ["U"] }, 3),
  card("Ponder", { typeLine: "Sorcery", colorIdentity: ["U"], cmc: 1 }, 1, ["U"], "maybeboard"),
];

function Harness({ onChange }: { onChange?: (filter: DeckFilter) => void }) {
  const [filter, setFilter] = useState<DeckFilter>(EMPTY_DECK_FILTER);
  return (
    <DeckCharts
      cards={DECK}
      nameLanguage="pt"
      filter={filter}
      onFilterChange={(f) => {
        setFilter(f);
        onChange?.(f);
      }}
    />
  );
}

const column = (label: RegExp) => screen.getByRole("button", { name: label });

describe("DeckCharts", () => {
  it("shows the mana curve first, stacked by color, with the average mana value", () => {
    render(<Harness />);
    expect(screen.getByRole("tab", { name: "Curva" }).getAttribute("aria-selected")).toBe("true");
    // Lands left out: 3 Elf/Bear and 1 Counterspell at 2; Ponder is in Maybeboard.
    expect(column(/^Custo 2:/).getAttribute("aria-label")).toBe("Custo 2: 4 cartas (Azul 1, Verde 3)");
    expect(column(/^Custo 0:/).getAttribute("aria-label")).toBe("Custo 0: 0 cartas");
    expect(screen.getByText("2,00")).toBeTruthy();
    expect(screen.getByText(/0,67 com terrenos/)).toBeTruthy();
  });

  it("splits the curve into permanents and spells instead", () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole("radio", { name: "Permanente/mágica" }));
    expect(column(/^Custo 2:/).getAttribute("aria-label")).toBe("Custo 2: 4 cartas (Permanentes 3, Mágicas 1)");
  });

  it("shows a tooltip with the count, the share and the cards on focus", () => {
    render(<Harness />);
    const two = column(/^Custo 2:/);
    fireEvent.focus(two);
    const tip = screen.getByRole("tooltip");
    expect(two.getAttribute("aria-describedby")).toBe(tip.id);
    expect(within(tip).getByText("Custo 2")).toBeTruthy();
    expect(within(tip).getByText("4 cartas · 100% das mágicas")).toBeTruthy();
    expect(within(tip).getByText("2 Elf (pt)")).toBeTruthy();
    expect(within(tip).getByText("1 Counterspell (pt)")).toBeTruthy();
    fireEvent.keyDown(two, { key: "Escape" });
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("shows a segment's own tooltip under the pointer, and filters the deck by its cards on click", () => {
    const onChange = vi.fn();
    render(<Harness onChange={onChange} />);
    const two = column(/^Custo 2:/);
    const green = two.querySelector<HTMLElement>("[data-series='G']")!;
    fireEvent.pointerMove(green);
    expect(within(screen.getByRole("tooltip")).getByText("3 cartas · 75% de custo 2")).toBeTruthy();
    fireEvent.click(green);
    expect(onChange).toHaveBeenLastCalledWith({
      ...EMPTY_DECK_FILTER,
      chart: { key: "curve:color:2:G", label: "Custo 2 · Verde", cardIds: ["Elf", "Bear"] },
    });
    expect(screen.getByRole("status").textContent).toContain("Filtrando: Custo 2 · Verde (2 cartas)");
    // A click on the same segment clears it.
    fireEvent.click(green);
    expect(onChange).toHaveBeenLastCalledWith({ ...EMPTY_DECK_FILTER, chart: undefined });
  });

  it("filters by a whole column from the keyboard, and moves between columns with the arrows", () => {
    const onChange = vi.fn();
    render(<Harness onChange={onChange} />);
    const zero = column(/^Custo 0:/);
    expect(zero.tabIndex).toBe(0);
    expect(column(/^Custo 2:/).tabIndex).toBe(-1);
    zero.focus();
    fireEvent.keyDown(zero, { key: "ArrowRight" });
    fireEvent.keyDown(document.activeElement!, { key: "ArrowRight" });
    expect(document.activeElement).toBe(column(/^Custo 2:/));
    fireEvent.click(document.activeElement!);
    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ chart: expect.objectContaining({ key: "curve:color:2", cardIds: ["Counterspell", "Elf", "Bear"] }) }),
    );
    expect(column(/^Custo 2:/).getAttribute("aria-pressed")).toBe("true");
  });

  it("hides and shows a series from the legend", () => {
    render(<Harness />);
    const legend = screen.getByRole("group", { name: "Legenda: mostrar ou ocultar" });
    fireEvent.click(within(legend).getByRole("button", { name: "Verde" }));
    expect(within(legend).getByRole("button", { name: "Verde" }).getAttribute("aria-pressed")).toBe("false");
    expect(column(/^Custo 2:/).getAttribute("aria-label")).toBe("Custo 2: 1 carta (Azul 1)");
  });

  it("sets each color's share of the cost symbols beside its share of the mana sources", () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole("tab", { name: "Cores" }));
    // Symbols: G×2 (Elf) + G (Bear) + U U (Counterspell) = 3 G, 2 U.
    // Sources: Elf ×2 G, 5 Forests G, 3 Islands U = 7 G, 3 U.
    expect(screen.getByRole("button", { name: "Verde: 60% dos símbolos de mana (3)" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Verde: 70% das fontes de mana (7)" })).toBeTruthy();
    const sources = screen.getByRole("button", { name: "Azul: 30% das fontes de mana (3)" });
    fireEvent.focus(sources);
    expect(within(screen.getByRole("tooltip")).getByText("3 Island (pt)")).toBeTruthy();
  });

  it("shows the types stacked by color, and switches tabs with the arrow keys", () => {
    render(<Harness />);
    const curve = screen.getByRole("tab", { name: "Curva" });
    fireEvent.keyDown(curve, { key: "ArrowLeft" });
    const types = screen.getByRole("tab", { name: "Tipos" });
    expect(types.getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(types);
    expect(screen.getByRole("button", { name: "Criatura: 3 cartas (Verde 3)" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Terreno: 8 cartas (Azul 3, Verde 5)" })).toBeTruthy();
  });

  it("says so while Main Deck is empty", () => {
    render(<DeckCharts cards={[]} />);
    expect(screen.getByText("Ainda sem cartas no Main Deck")).toBeTruthy();
  });
});

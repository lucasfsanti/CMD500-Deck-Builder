import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { EMPTY_DECK_FILTER, type DeckFilter } from "../../lib/organizer/deck-filter";
import { FilterMenu } from "./FilterMenu";

function Harness({ onChange, initial = EMPTY_DECK_FILTER }: { onChange?: (f: DeckFilter) => void; initial?: DeckFilter }) {
  const [filter, setFilter] = useState<DeckFilter>(initial);
  return (
    <FilterMenu
      filter={filter}
      onFilterChange={(f) => {
        setFilter(f);
        onChange?.(f);
      }}
    />
  );
}

describe("FilterMenu", () => {
  it("opens from the 'Filtros' button with name, color, mana value, type and price", () => {
    render(<Harness />);
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Filtros" }));
    expect(screen.getByRole("dialog", { name: "Filtrar cartas do deck" })).toBeTruthy();
    expect(screen.getByLabelText("Filtrar cartas do deck por nome")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Azul" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Custo 7 ou mais" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Criaturas" })).toBeTruthy();
    expect(screen.getByLabelText("Valor mínimo, em reais")).toBeTruthy();
    expect(screen.getByLabelText("Valor máximo, em reais")).toBeTruthy();
  });

  it("toggles choices, counts the categories in use and clears them", () => {
    const onChange = vi.fn();
    render(<Harness onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Filtros" }));
    fireEvent.click(screen.getByRole("button", { name: "Azul" }));
    fireEvent.click(screen.getByRole("button", { name: "Preto" }));
    fireEvent.click(screen.getByRole("button", { name: "Custo 2" }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ colors: ["U", "B"], cmc: [2] }));
    expect(screen.getByRole("button", { name: "Azul" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: "Filtros (2 em uso)" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Azul" }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ colors: ["B"] }));

    fireEvent.click(screen.getByRole("button", { name: "Limpar filtros" }));
    expect(onChange).toHaveBeenLastCalledWith(EMPTY_DECK_FILTER);
    expect(screen.getByRole("button", { name: "Filtros" })).toBeTruthy();
  });

  it("shows a chart selection as the 'Gráfico' category, which can be removed", () => {
    const onChange = vi.fn();
    const chart = { key: "curve:color:2", label: "Custo 2 · Azul", cardIds: ["a", "b"] };
    render(<Harness onChange={onChange} initial={{ ...EMPTY_DECK_FILTER, cmc: [2], chart }} />);
    fireEvent.click(screen.getByRole("button", { name: "Filtros (2 em uso)" }));
    expect(screen.getByText("Custo 2 · Azul (2 cartas)")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Remover o filtro do gráfico: Custo 2 · Azul" }));
    expect(onChange).toHaveBeenLastCalledWith({ ...EMPTY_DECK_FILTER, cmc: [2], chart: undefined });
    expect(screen.queryByText("Gráfico")).toBeNull();
  });

  it("closes on Escape and on a click outside", () => {
    render(<Harness />);
    const button = screen.getByRole("button", { name: "Filtros" });
    fireEvent.click(button);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();

    fireEvent.click(button);
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

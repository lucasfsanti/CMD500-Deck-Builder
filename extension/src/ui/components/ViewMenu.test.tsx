import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { ViewMenu } from "./DeckToolbar";

function renderMenu(extra: { customOrder?: boolean } = {}) {
  const props = {
    ...extra,
    viewMode: "list" as const,
    onViewModeChange: vi.fn(),
    groupingAxis: "type" as const,
    onGroupingAxisChange: vi.fn(),
    sortAxis: "cmc" as const,
    onSortAxisChange: vi.fn(),
  };
  render(<ViewMenu {...props} />);
  fireEvent.click(screen.getByRole("button", { name: "Exibição" }));
  return props;
}

const selected = (list: string) =>
  within(screen.getByRole("listbox", { name: list }))
    .getAllByRole("option")
    .filter((o) => o.getAttribute("aria-selected") === "true")
    .map((o) => o.textContent?.replace("✓", ""));

describe("ViewMenu", () => {
  it("opens from 'Exibição' with the views, grouping and sort, each named, focus on the current view", () => {
    expect(screen.queryByRole("dialog")).toBeNull();
    renderMenu();
    expect(screen.getByRole("dialog", { name: "Visualização, agrupamento e ordenação" })).toBeTruthy();
    const views = screen.getByRole("radiogroup", { name: "Visualização" });
    // On the phone the views show their names beside the icons.
    expect(within(views).getAllByRole("radio").map((r) => r.textContent)).toEqual(["Texto", "Pilhas", "Grade", "Grade Compacta"]);
    expect(within(views).getByRole("radio", { name: "Texto" }).getAttribute("aria-checked")).toBe("true");
    expect(selected("Agrupar por")).toEqual(["Tipo"]);
    expect(selected("Ordenar por")).toEqual(["Custo de Mana"]);
    expect(document.activeElement).toBe(within(views).getByRole("radio", { name: "Texto" }));
  });

  it("passes on each choice and stays open for the next", () => {
    const props = renderMenu();
    fireEvent.click(screen.getByRole("radio", { name: "Grade" }));
    fireEvent.click(within(screen.getByRole("listbox", { name: "Agrupar por" })).getByRole("option", { name: "Cor" }));
    fireEvent.click(within(screen.getByRole("listbox", { name: "Ordenar por" })).getByRole("option", { name: "Valor (R$)" }));
    expect(props.onViewModeChange).toHaveBeenCalledWith("visual");
    expect(props.onGroupingAxisChange).toHaveBeenCalledWith("color");
    expect(props.onSortAxisChange).toHaveBeenCalledWith("price");
    expect(screen.getByRole("dialog")).toBeTruthy();
  });

  it("closes on Escape, giving focus back to the button, and on a click outside", () => {
    renderMenu();
    const button = screen.getByRole("button", { name: "Exibição" });
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(button);

    fireEvent.click(button);
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("with a manual order, says so above the sorts and passes on the active sort picked again", () => {
    const props = renderMenu({ customOrder: true });
    const sorts = screen.getByRole("listbox", { name: "Ordenar por" });
    expect(screen.getByText(/reordenou cartas à mão/)).toBeTruthy();
    expect(sorts.getAttribute("aria-describedby")).toBeTruthy();
    fireEvent.click(within(sorts).getByRole("option", { name: "Custo de Mana" }));
    expect(props.onSortAxisChange).toHaveBeenCalledWith("cmc");
  });

  it("without a manual order, picking the active sort or grouping again changes nothing", () => {
    const props = renderMenu();
    expect(screen.queryByText(/reordenou cartas à mão/)).toBeNull();
    fireEvent.click(within(screen.getByRole("listbox", { name: "Ordenar por" })).getByRole("option", { name: "Custo de Mana" }));
    fireEvent.click(within(screen.getByRole("listbox", { name: "Agrupar por" })).getByRole("option", { name: "Tipo" }));
    expect(props.onSortAxisChange).not.toHaveBeenCalled();
    expect(props.onGroupingAxisChange).not.toHaveBeenCalled();
  });
});

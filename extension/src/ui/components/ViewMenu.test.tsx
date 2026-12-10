import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ViewMenu } from "./DeckToolbar";

function renderMenu() {
  const props = {
    viewMode: "list" as const,
    onViewModeChange: vi.fn(),
    groupingAxis: "type" as const,
    onGroupingAxisChange: vi.fn(),
    sortAxis: "cmc" as const,
    onSortAxisChange: vi.fn(),
  };
  render(<ViewMenu {...props} />);
  return props;
}

describe("ViewMenu", () => {
  it("opens from 'Exibição' with the view, grouping and sort selects, each named", () => {
    renderMenu();
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Exibição" }));
    const dialog = screen.getByRole("dialog", { name: "Visualização, agrupamento e ordenação" });
    expect(dialog).toBeTruthy();
    expect((screen.getByLabelText("Visualização") as HTMLSelectElement).value).toBe("list");
    expect((screen.getByLabelText("Agrupar por") as HTMLSelectElement).value).toBe("type");
    expect((screen.getByLabelText("Ordenar por") as HTMLSelectElement).value).toBe("cmc");
    expect(document.activeElement).toBe(screen.getByLabelText("Visualização"));
  });

  it("passes on each choice", () => {
    const props = renderMenu();
    fireEvent.click(screen.getByRole("button", { name: "Exibição" }));
    fireEvent.change(screen.getByLabelText("Visualização"), { target: { value: "visual" } });
    fireEvent.change(screen.getByLabelText("Agrupar por"), { target: { value: "color" } });
    fireEvent.change(screen.getByLabelText("Ordenar por"), { target: { value: "price" } });
    expect(props.onViewModeChange).toHaveBeenCalledWith("visual");
    expect(props.onGroupingAxisChange).toHaveBeenCalledWith("color");
    expect(props.onSortAxisChange).toHaveBeenCalledWith("price");
  });

  it("closes on Escape, giving focus back to the button, and on a click outside", () => {
    renderMenu();
    const button = screen.getByRole("button", { name: "Exibição" });
    fireEvent.click(button);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(button);

    fireEvent.click(button);
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

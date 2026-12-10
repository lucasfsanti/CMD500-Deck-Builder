import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { ChoiceMenu, SegmentedControl } from "./ChoiceControls";

const SORTS = [
  { value: "cmc", label: "Custo de Mana" },
  { value: "name", label: "Nome" },
  { value: "color", label: "Cor" },
] as const;

function renderMenu(extra: { valueText?: string; note?: string } = {}) {
  const onPick = vi.fn();
  render(<ChoiceMenu label="Ordenar por" icon={null} choices={SORTS} value="name" onPick={onPick} {...extra} />);
  const button = screen.getByRole("button", { name: /^Ordenar por/ });
  return { onPick, button };
}

describe("ChoiceMenu", () => {
  it("shows its name, value and a closed list", () => {
    const { button } = renderMenu();
    expect(button.textContent).toBe("Ordenar porNome");
    expect(button.getAttribute("aria-haspopup")).toBe("listbox");
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  it("opens on a click with focus on the chosen option; a pick closes it and returns focus", () => {
    const { onPick, button } = renderMenu();
    fireEvent.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("true");
    const list = screen.getByRole("listbox", { name: "Ordenar por" });
    expect(document.activeElement).toBe(within(list).getByRole("option", { name: "Nome" }));
    expect(within(list).getByRole("option", { name: "Nome" }).getAttribute("aria-selected")).toBe("true");
    fireEvent.click(within(list).getByRole("option", { name: "Cor" }));
    expect(onPick).toHaveBeenCalledWith("color");
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(document.activeElement).toBe(button);
  });

  it("works from the keyboard: arrows open it and move, wrapping, Home and End jump, Escape closes", () => {
    const { onPick, button } = renderMenu();
    button.focus();
    fireEvent.keyDown(button, { key: "ArrowDown" });
    const option = (name: string) => within(screen.getByRole("listbox")).getByRole("option", { name });
    expect(document.activeElement).toBe(option("Nome"));
    fireEvent.keyDown(document.activeElement!, { key: "ArrowDown" });
    expect(document.activeElement).toBe(option("Cor"));
    fireEvent.keyDown(document.activeElement!, { key: "ArrowDown" });
    expect(document.activeElement).toBe(option("Custo de Mana"));
    fireEvent.keyDown(document.activeElement!, { key: "ArrowUp" });
    expect(document.activeElement).toBe(option("Cor"));
    fireEvent.keyDown(document.activeElement!, { key: "Home" });
    expect(document.activeElement).toBe(option("Custo de Mana"));
    fireEvent.keyDown(document.activeElement!, { key: "End" });
    expect(document.activeElement).toBe(option("Cor"));
    // Options are buttons: Enter and Space press them.
    expect(document.activeElement?.tagName).toBe("BUTTON");
    fireEvent.keyDown(document.activeElement!, { key: "Escape" });
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(document.activeElement).toBe(button);
    expect(onPick).not.toHaveBeenCalled();
  });

  it("closes when focus leaves it", () => {
    const { button } = renderMenu();
    fireEvent.click(button);
    fireEvent.blur(within(screen.getByRole("listbox")).getByRole("option", { name: "Nome" }), { relatedTarget: document.body });
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  it("passes on a pick of the current option too", () => {
    const { onPick, button } = renderMenu();
    fireEvent.click(button);
    fireEvent.click(within(screen.getByRole("listbox")).getByRole("option", { name: "Nome" }));
    expect(onPick).toHaveBeenCalledWith("name");
  });

  it("can show another value and a note (the manual order)", () => {
    const { button } = renderMenu({ valueText: "Ordem manual", note: "Escolha uma ordenação." });
    expect(button.textContent).toBe("Ordenar porOrdem manual");
    fireEvent.click(button);
    const note = screen.getByText("Escolha uma ordenação.");
    expect(screen.getByRole("listbox").getAttribute("aria-describedby")).toBe(note.id);
  });
});

describe("SegmentedControl", () => {
  const VIEWS = [
    { value: "list", label: "Texto" },
    { value: "stacks", label: "Pilhas" },
    { value: "visual", label: "Grade" },
  ] as const;

  it("is a radio group whose icon-only options are named by their labels, one tab stop at the chosen one", () => {
    render(<SegmentedControl label="Visualização" choices={VIEWS} value="stacks" onChange={vi.fn()} />);
    const radios = within(screen.getByRole("radiogroup", { name: "Visualização" })).getAllByRole("radio");
    expect(radios.map((r) => r.getAttribute("aria-label"))).toEqual(["Texto", "Pilhas", "Grade"]);
    expect(radios.map((r) => r.getAttribute("title"))).toEqual(["Texto", "Pilhas", "Grade"]);
    expect(radios.map((r) => r.getAttribute("aria-checked"))).toEqual(["false", "true", "false"]);
    expect(radios.map((r) => r.tabIndex)).toEqual([-1, 0, -1]);
  });

  it("picks with a click, and with the arrows, which move the choice and focus, wrapping", () => {
    const onChange = vi.fn();
    render(<SegmentedControl label="Visualização" choices={VIEWS} value="list" onChange={onChange} />);
    fireEvent.click(screen.getByRole("radio", { name: "Grade" }));
    expect(onChange).toHaveBeenLastCalledWith("visual");
    fireEvent.keyDown(screen.getByRole("radio", { name: "Texto" }), { key: "ArrowRight" });
    expect(onChange).toHaveBeenLastCalledWith("stacks");
    expect(document.activeElement).toBe(screen.getByRole("radio", { name: "Pilhas" }));
    fireEvent.keyDown(screen.getByRole("radio", { name: "Texto" }), { key: "ArrowLeft" });
    expect(onChange).toHaveBeenLastCalledWith("visual");
  });

  it("as a placeholder, can't be focused or pressed", () => {
    render(<SegmentedControl label="Visualização" choices={VIEWS} value="list" onChange={vi.fn()} ghost />);
    for (const radio of screen.getAllByRole("radio")) {
      expect((radio as HTMLButtonElement).disabled).toBe(true);
      expect(radio.tabIndex).toBe(-1);
    }
  });
});

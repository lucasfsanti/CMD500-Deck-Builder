import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { QuantityField } from "./QuantityField";
import type { DeckCard } from "../../lib/deck/types";

const card = { id: "a", name: "Sol Ring", quantity: 2, zone: "mainDeck" } as DeckCard;

function setup(quantity = 2) {
  const onQuantityChange = vi.fn();
  render(<QuantityField card={{ ...card, quantity }} name="Sol Ring" onQuantityChange={onQuantityChange} />);
  return { input: screen.getByLabelText("quantidade de Sol Ring") as HTMLInputElement, onQuantityChange };
}

describe("QuantityField", () => {
  it("applies a typed value on Enter", () => {
    const { input, onQuantityChange } = setup();
    input.focus();
    fireEvent.change(input, { target: { value: "5" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onQuantityChange).toHaveBeenCalledTimes(1);
    expect(onQuantityChange).toHaveBeenCalledWith("a", 5);
  });

  it("keeps the value between 1 and 99", () => {
    const { input, onQuantityChange } = setup();
    fireEvent.change(input, { target: { value: "0" } });
    fireEvent.blur(input);
    expect(onQuantityChange).toHaveBeenLastCalledWith("a", 1);
    expect(input.value).toBe("1");
  });

  it("ignores letters and puts the old value back when left empty", () => {
    const { input, onQuantityChange } = setup();
    fireEvent.change(input, { target: { value: "ab" } });
    expect(input.value).toBe("");
    fireEvent.blur(input);
    expect(input.value).toBe("2");
    expect(onQuantityChange).not.toHaveBeenCalled();
  });

  it("drops what was typed on Escape", () => {
    const { input, onQuantityChange } = setup();
    input.focus();
    fireEvent.change(input, { target: { value: "9" } });
    fireEvent.keyDown(input, { key: "Escape" });
    expect(onQuantityChange).not.toHaveBeenCalled();
    expect(input.value).toBe("2");
  });

  it("doesn't call back when the value is unchanged", () => {
    const { input, onQuantityChange } = setup();
    fireEvent.blur(input);
    expect(onQuantityChange).not.toHaveBeenCalled();
  });
});

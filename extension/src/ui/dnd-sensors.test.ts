import { describe, expect, it, vi } from "vitest";
import { DeckTouchSensor, MouseAndPenSensor } from "./dnd-sensors";

function pointerDown(pointerType: string) {
  return { nativeEvent: { pointerType, isPrimary: true, button: 0 } } as unknown as React.PointerEvent;
}

function touchStart(target: Element) {
  return { nativeEvent: { target, touches: [{}] } } as unknown as React.TouchEvent;
}

describe("MouseAndPenSensor", () => {
  const [activator] = MouseAndPenSensor.activators;

  it("lifts a card under the mouse or a pen", () => {
    for (const type of ["mouse", "pen"]) {
      const onActivation = vi.fn();
      expect(activator!.handler(pointerDown(type) as never, { onActivation } as never)).toBe(true);
      expect(onActivation).toHaveBeenCalled();
    }
  });

  it("leaves a touch to the touch sensor", () => {
    const onActivation = vi.fn();
    expect(activator!.handler(pointerDown("touch") as never, { onActivation } as never)).toBe(false);
    expect(onActivation).not.toHaveBeenCalled();
  });
});

describe("DeckTouchSensor", () => {
  const [activator] = DeckTouchSensor.activators;

  it("starts on the card itself", () => {
    const row = document.createElement("div");
    row.appendChild(document.createElement("span"));
    expect(activator!.handler(touchStart(row.firstElementChild!) as never, {} as never)).toBe(true);
  });

  it("never starts on a control inside the card", () => {
    const row = document.createElement("div");
    row.innerHTML = '<button type="button"><span>⋮</span></button><input type="number" />';
    expect(activator!.handler(touchStart(row.querySelector("span")!) as never, {} as never)).toBe(false);
    expect(activator!.handler(touchStart(row.querySelector("input")!) as never, {} as never)).toBe(false);
  });
});

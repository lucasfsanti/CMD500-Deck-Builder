import { describe, expect, it } from "vitest";
import type { ClientRect } from "@dnd-kit/core";
import { innermostUnderPointer } from "./collision";

function rect(left: number, top: number, width: number, height: number): ClientRect {
  return { left, top, width, height, right: left + width, bottom: top + height };
}

function collide(rects: Record<string, ClientRect>, pointer: { x: number; y: number }) {
  const droppableRects = new Map(Object.entries(rects));
  const droppableContainers = Object.keys(rects).map((id) => ({ id, rect: { current: rects[id] } }));
  return innermostUnderPointer({
    active: {} as never,
    collisionRect: rect(pointer.x, pointer.y, 1, 1),
    droppableRects,
    droppableContainers: droppableContainers as never,
    pointerCoordinates: pointer,
  }).map((c) => c.id);
}

describe("innermostUnderPointer", () => {
  it("prefers a card over the zone around it", () => {
    expect(collide({ zone: rect(0, 0, 800, 600), card: rect(10, 10, 300, 30) }, { x: 20, y: 20 })[0]).toBe("card");
  });

  it("picks the stacked card whose name bar is under the pointer", () => {
    // A stack: each card 170×238, the next one 30px lower, covering it.
    const rects = {
      zone: rect(0, 0, 800, 1200),
      a: rect(10, 100, 170, 238),
      b: rect(10, 130, 170, 238),
      c: rect(10, 160, 170, 238),
      d: rect(10, 190, 170, 238),
      e: rect(10, 220, 170, 238),
    };
    expect(collide(rects, { x: 50, y: 225 })[0]).toBe("e");
    expect(collide(rects, { x: 50, y: 195 })[0]).toBe("d");
    expect(collide(rects, { x: 50, y: 105 })[0]).toBe("a");
  });

  it("finds nothing outside every droppable", () => {
    expect(collide({ card: rect(10, 10, 100, 30) }, { x: 500, y: 500 })).toEqual([]);
  });
});

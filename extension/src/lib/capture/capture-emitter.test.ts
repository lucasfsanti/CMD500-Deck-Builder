import { describe, expect, it, vi } from "vitest";
import { createCaptureEmitter } from "./capture-emitter";
import type { CaptureResult } from "./deck-page-parser";

const first: CaptureResult = { status: "ok", cards: [] };
const second: CaptureResult = { status: "unrecognized-page" };

describe("createCaptureEmitter (in-page-deckbuilder task 1.3)", () => {
  it("replays the latest capture to a subscriber added after it was published", () => {
    const emitter = createCaptureEmitter();
    emitter.publish(first);
    emitter.publish(second);

    const listener = vi.fn();
    emitter.subscribe(listener);

    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener).toHaveBeenCalledWith(second);
    expect(emitter.latest()).toBe(second);
  });

  it("calls nothing on subscribe before any capture, then delivers later ones", () => {
    const emitter = createCaptureEmitter();
    const listener = vi.fn();
    emitter.subscribe(listener);
    expect(listener).not.toHaveBeenCalled();

    emitter.publish(first);
    expect(listener).toHaveBeenCalledWith(first);
  });

  it("stops delivering after unsubscribe", () => {
    const emitter = createCaptureEmitter();
    const listener = vi.fn();
    const unsubscribe = emitter.subscribe(listener);
    unsubscribe();

    emitter.publish(first);
    expect(listener).not.toHaveBeenCalled();
  });
});

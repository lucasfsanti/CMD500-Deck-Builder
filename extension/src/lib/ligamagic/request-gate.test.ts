import { describe, expect, it, vi } from "vitest";
import { blockFromResponse, createRequestGate } from "./request-gate";

const URL_A = "https://www.ligamagic.com.br/?view=cards%2Fcard&card=Sol+Ring&tipo=1";

describe("createRequestGate", () => {
  it("starts open, blocks with a reason, and reopens only on retry", () => {
    const gate = createRequestGate();
    expect(gate.state()).toBe("open");
    expect(gate.reason()).toBeUndefined();

    gate.block({ kind: "error" });
    expect(gate.isBlocked()).toBe(true);
    expect(gate.reason()).toEqual({ kind: "error" });

    gate.retry();
    expect(gate.isBlocked()).toBe(false);
    expect(gate.reason()).toBeUndefined();
  });

  it("tells subscribers about each block and retry, with the reason", () => {
    const gate = createRequestGate();
    const listener = vi.fn();
    gate.subscribe(listener);
    gate.block({ kind: "rate-limited" });
    gate.retry();
    expect(listener.mock.calls).toEqual([
      ["blocked", { kind: "rate-limited" }],
      ["open", undefined],
    ]);
  });

  it("lets a verification replace a lesser reason, but keeps the first otherwise", () => {
    const gate = createRequestGate();
    const listener = vi.fn();
    gate.subscribe(listener);
    gate.block({ kind: "error" });
    gate.block({ kind: "rate-limited" });
    expect(gate.reason()).toEqual({ kind: "error" });
    gate.block({ kind: "challenge", url: URL_A });
    expect(gate.reason()).toEqual({ kind: "challenge", url: URL_A });
    gate.block({ kind: "challenge", url: "https://elsewhere" });
    gate.block({ kind: "error" });
    expect(gate.reason()).toEqual({ kind: "challenge", url: URL_A });
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it("ignores a retry while open", () => {
    const gate = createRequestGate();
    const listener = vi.fn();
    gate.subscribe(listener);
    gate.retry();
    expect(listener).not.toHaveBeenCalled();
  });

  it("stops telling a subscriber once it unsubscribes", () => {
    const gate = createRequestGate();
    const listener = vi.fn();
    const unsubscribe = gate.subscribe(listener);
    unsubscribe();
    gate.block({ kind: "error" });
    expect(listener).not.toHaveBeenCalled();
  });
});

describe("blockFromResponse", () => {
  it.each([
    ["403", new Response("", { status: 403 }), { kind: "challenge", url: URL_A }],
    ["503", new Response("", { status: 503 }), { kind: "challenge", url: URL_A }],
    ["cf-mitigated", new Response("", { status: 200, headers: { "cf-mitigated": "challenge" } }), { kind: "challenge", url: URL_A }],
    ["429", new Response("", { status: 429 }), { kind: "rate-limited" }],
    ["200", new Response("{}", { status: 200 }), undefined],
    ["500", new Response("", { status: 500 }), undefined],
  ] as const)("reads HTTP %s", (_label, response, reason) => {
    expect(blockFromResponse(response, URL_A)).toEqual(reason);
  });
});

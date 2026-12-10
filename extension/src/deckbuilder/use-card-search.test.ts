import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import type { CardSearchResponse } from "../lib/ligamagic/card-search";
import { createRequestGate } from "../lib/ligamagic/request-gate";
import { SEARCH_PAUSE_MS, useCardSearch, type SearchFn } from "./use-card-search";

const SOL_RING = { cardId: 16117, namePrimary: "Anel Solar", nameSecondary: "Sol Ring" };

interface Call {
  text: string;
  signal: AbortSignal;
  resolve(response: CardSearchResponse): void;
}

/** A search whose requests stay pending until the test resolves them. */
function controllableSearch() {
  const calls: Call[] = [];
  const search = vi.fn<SearchFn>(
    (text, { signal }) =>
      new Promise((resolve, reject) => {
        signal.addEventListener("abort", () => reject(new DOMException("aborted", "AbortError")));
        calls.push({ text, signal, resolve });
      }),
  );
  const nth = (i: number): Call => {
    const call = calls[i];
    if (!call) throw new Error(`no search call #${i}`);
    return call;
  };
  return { search, calls, nth };
}

async function typeEach(result: { current: ReturnType<typeof useCardSearch> }, text: string, gapMs: number) {
  for (let i = 1; i <= text.length; i++) {
    act(() => result.current.setQuery(text.slice(0, i)));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(gapMs);
    });
  }
}

async function pause(ms = SEARCH_PAUSE_MS) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

async function answer(call: Call, response: CardSearchResponse) {
  await act(async () => {
    call.resolve(response);
  });
}

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("useCardSearch: searches are paced by user input", () => {
  it("sends one request after continuous typing stops", async () => {
    const { search, calls, nth } = controllableSearch();
    const { result } = renderHook(() => useCardSearch(search));

    await typeEach(result, "Lightning Bolt", 100);
    expect(search).not.toHaveBeenCalled();

    await pause();
    expect(search).toHaveBeenCalledTimes(1);
    expect(nth(0).text).toBe("lightning bolt");
    expect(result.current.state).toEqual({ status: "loading" });
  });

  it("sends nothing for fewer than 3 characters", async () => {
    const { search } = controllableSearch();
    const { result } = renderHook(() => useCardSearch(search));

    act(() => result.current.setQuery("so"));
    await pause(1000);
    act(() => result.current.setQuery("  so  "));
    await pause(1000);

    expect(search).not.toHaveBeenCalled();
    expect(result.current.state).toEqual({ status: "idle" });
  });

  it("cancels the in-flight search before sending the new one", async () => {
    const { search, calls, nth } = controllableSearch();
    const { result } = renderHook(() => useCardSearch(search));

    act(() => result.current.setQuery("sol"));
    await pause();
    expect(calls).toHaveLength(1);

    act(() => result.current.setQuery("sol ring"));
    expect(nth(0).signal.aborted).toBe(true);
    await pause();
    expect(calls).toHaveLength(2);

    await answer(nth(1), { kind: "ok", results: [SOL_RING] });
    expect(result.current.state).toEqual({ status: "results", results: [SOL_RING] });
  });

  it("shows a repeated search's earlier results without a new request", async () => {
    const { search, calls, nth } = controllableSearch();
    const { result } = renderHook(() => useCardSearch(search));

    act(() => result.current.setQuery("anel solar"));
    await pause();
    await answer(nth(0), { kind: "ok", results: [SOL_RING] });

    act(() => result.current.setQuery("ponder"));
    await pause();
    await answer(nth(1), { kind: "ok", results: [] });
    expect(result.current.state).toEqual({ status: "results", results: [] });

    act(() => result.current.setQuery("Anel Solar "));
    expect(result.current.state).toEqual({ status: "results", results: [SOL_RING] });
    await pause(1000);
    expect(search).toHaveBeenCalledTimes(2);
  });

  it("reports an unrecognized response as unavailable without blocking", async () => {
    const { search, calls, nth } = controllableSearch();
    const { result } = renderHook(() => useCardSearch(search));

    act(() => result.current.setQuery("sol ring"));
    await pause();
    await answer(nth(0), { kind: "unrecognized" });
    expect(result.current.state).toEqual({ status: "unavailable" });

    act(() => result.current.setQuery("ponder"));
    await pause();
    expect(search).toHaveBeenCalledTimes(2);
  });
});

describe("useCardSearch: blocks are surfaced, never bypassed", () => {
  const challenge = { kind: "challenge", url: "https://www.clubedaliga.com.br/api/cardsearch?query=sol+ring" } as const;

  it.each([challenge, { kind: "rate-limited" }, { kind: "error" }] as const)("sends nothing more after a %o", async (reason) => {
    const { search, nth } = controllableSearch();
    const { result } = renderHook(() => useCardSearch(search));

    act(() => result.current.setQuery("sol ring"));
    await pause();
    await answer(nth(0), { kind: "stopped", reason });
    expect(result.current.state).toEqual({ status: "blocked", reason });

    // Typing again without retrying sends nothing.
    await typeEach(result, "ponder", 50);
    await pause(5000);
    expect(search).toHaveBeenCalledTimes(1);
    expect(result.current.state).toEqual({ status: "blocked", reason });
    expect(result.current.query).toBe("ponder");
  });

  it("treats a thrown search as an error and blocks", async () => {
    const search = vi.fn<SearchFn>(async () => {
      throw new Error("boom");
    });
    const { result } = renderHook(() => useCardSearch(search));

    act(() => result.current.setQuery("sol ring"));
    await pause();
    expect(result.current.state).toEqual({ status: "blocked", reason: { kind: "error" } });
  });

  it("on the user's retry, searches the current text again at once, without retyping it", async () => {
    const { search, nth } = controllableSearch();
    const { result } = renderHook(() => useCardSearch(search));

    act(() => result.current.setQuery("sol ring"));
    await pause();
    await answer(nth(0), { kind: "stopped", reason: challenge });
    await typeEach(result, "ponder", 50);
    expect(search).toHaveBeenCalledTimes(1);

    act(() => result.current.retry());
    expect(search).toHaveBeenCalledTimes(2);
    expect(nth(1).text).toBe("ponder");
    expect(result.current.state).toEqual({ status: "loading" });
    await answer(nth(1), { kind: "ok", results: [SOL_RING] });
    expect(result.current.state).toEqual({ status: "results", results: [SOL_RING] });

    // Searching goes on under the normal pacing.
    await typeEach(result, "sol", 50);
    expect(search).toHaveBeenCalledTimes(2);
    await pause();
    expect(search).toHaveBeenCalledTimes(3);
  });

  it("blocks again if the retry is answered with another block", async () => {
    const { search, nth } = controllableSearch();
    const { result } = renderHook(() => useCardSearch(search));

    act(() => result.current.setQuery("sol ring"));
    await pause();
    await answer(nth(0), { kind: "stopped", reason: challenge });
    act(() => result.current.retry());
    await answer(nth(1), { kind: "stopped", reason: { kind: "rate-limited" } });
    expect(result.current.state).toEqual({ status: "blocked", reason: { kind: "rate-limited" } });
    await typeEach(result, "ponder", 50);
    await pause(5000);
    expect(search).toHaveBeenCalledTimes(2);
  });

  it("follows a block and a retry from elsewhere on the page (a price lookup)", async () => {
    const gate = createRequestGate();
    const { search, nth } = controllableSearch();
    const { result } = renderHook(() => useCardSearch(search, gate));

    act(() => result.current.setQuery("sol ring"));
    await pause();
    await answer(nth(0), { kind: "ok", results: [SOL_RING] });

    act(() => gate.block(challenge));
    expect(result.current.state).toEqual({ status: "blocked", reason: challenge });

    // "sol ring" is cached: the retry shows it without a request.
    act(() => gate.retry());
    expect(result.current.state).toEqual({ status: "results", results: [SOL_RING] });
    expect(search).toHaveBeenCalledTimes(1);
  });

  it("shows a block that happened before it mounted", () => {
    const gate = createRequestGate();
    gate.block({ kind: "error" });
    const { result } = renderHook(() => useCardSearch(vi.fn<SearchFn>(), gate));
    expect(result.current.state).toEqual({ status: "blocked", reason: { kind: "error" } });
  });

  it("aborts the in-flight request when unmounted", async () => {
    const { search, calls, nth } = controllableSearch();
    const { result, unmount } = renderHook(() => useCardSearch(search));

    act(() => result.current.setQuery("sol ring"));
    await pause();
    unmount();
    expect(nth(0).signal.aborted).toBe(true);
  });
});

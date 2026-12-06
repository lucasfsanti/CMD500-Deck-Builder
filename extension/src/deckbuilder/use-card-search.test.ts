import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import type { CardSearchResponse } from "../lib/ligamagic/card-search";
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

describe("useCardSearch: challenges are surfaced, never bypassed", () => {
  it.each(["challenge", "error"] as const)("sends nothing more after a %s", async (kind) => {
    const { search, calls, nth } = controllableSearch();
    const { result } = renderHook(() => useCardSearch(search));

    act(() => result.current.setQuery("sol ring"));
    await pause();
    await answer(nth(0), { kind });
    expect(result.current.state).toEqual({ status: "blocked" });

    // Typing again without resolving it on the original page sends nothing.
    await typeEach(result, "ponder", 50);
    await pause(5000);
    expect(search).toHaveBeenCalledTimes(1);
    expect(result.current.state).toEqual({ status: "blocked" });
    expect(result.current.query).toBe("ponder");
  });

  it("treats a thrown search as an error and blocks", async () => {
    const search = vi.fn<SearchFn>(async () => {
      throw new Error("boom");
    });
    const { result } = renderHook(() => useCardSearch(search));

    act(() => result.current.setQuery("sol ring"));
    await pause();
    expect(result.current.state).toEqual({ status: "blocked" });
  });

  it("resumes under normal pacing once the user resolves it and types again", async () => {
    const { search, calls, nth } = controllableSearch();
    const { result } = renderHook(() => useCardSearch(search));

    act(() => result.current.setQuery("sol ring"));
    await pause();
    await answer(nth(0), { kind: "challenge" });

    // "Ver página original" alone sends nothing.
    act(() => result.current.releaseBlock());
    await pause(5000);
    expect(search).toHaveBeenCalledTimes(1);

    await typeEach(result, "ponder", 50);
    expect(search).toHaveBeenCalledTimes(1);
    await pause();
    expect(search).toHaveBeenCalledTimes(2);
    expect(nth(1).text).toBe("ponder");
    await answer(nth(1), { kind: "ok", results: [] });
    expect(result.current.state).toEqual({ status: "results", results: [] });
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

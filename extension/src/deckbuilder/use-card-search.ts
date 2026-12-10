import { useCallback, useEffect, useRef, useState } from "react";
import { normalizeSearchQuery, searchCards, type CardSearchResponse, type CardSearchResult } from "../lib/ligamagic/card-search";
import { createRequestGate, type BlockReason, type RequestGate } from "../lib/ligamagic/request-gate";

// Pacing mirrors LigaMagic's own search bar (3 characters,
// a 250 ms pause), one request in flight per page, a per-page cache, and a
// blocked state after a verification, rate limit or failed request. Nothing
// is retried automatically: only the user's "tentar de novo" sends again.

export const MIN_SEARCH_CHARS = 3;
export const SEARCH_PAUSE_MS = 250;

export type CardSearchState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "results"; results: CardSearchResult[] }
  /** LigaMagic stopped answering (here or in a price lookup): nothing is sent until the user retries. */
  | { status: "blocked"; reason: BlockReason }
  /** LigaMagic's search answered in a shape we don't recognize. */
  | { status: "unavailable" };

export type SearchFn = (text: string, options: { signal: AbortSignal }) => Promise<CardSearchResponse>;

export interface CardSearch {
  query: string;
  state: CardSearchState;
  setQuery(text: string): void;
  /**
   * The user's "tentar de novo" from the blocked message: reopens the page's
   * requests and searches the current text again, without retyping it.
   */
  retry(): void;
}

/**
 * `gate` is the page's shared blocked state (request-gate.ts): a challenge
 * hit by a price lookup blocks searching too, and vice versa.
 */
export function useCardSearch(search: SearchFn = searchCards, gate?: RequestGate): CardSearch {
  const [query, setQueryValue] = useState("");
  const [state, setState] = useState<CardSearchState>({ status: "idle" });
  const cache = useRef(new Map<string, CardSearchResult[]>());
  const inFlight = useRef<AbortController | undefined>(undefined);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [ownGate] = useState(createRequestGate);
  const activeGate = gate ?? ownGate;
  const gateRef = useRef(activeGate);
  gateRef.current = activeGate;
  const searchRef = useRef(search);
  searchRef.current = search;
  const queryRef = useRef("");

  const cancelPending = useCallback(() => {
    if (timer.current !== undefined) clearTimeout(timer.current);
    timer.current = undefined;
    inFlight.current?.abort();
    inFlight.current = undefined;
  }, []);

  useEffect(() => cancelPending, [cancelPending]);

  const run = useCallback(async (normalized: string) => {
    inFlight.current?.abort();
    const controller = new AbortController();
    inFlight.current = controller;
    setState({ status: "loading" });

    let response: CardSearchResponse;
    try {
      response = await searchRef.current(normalized, { signal: controller.signal });
    } catch {
      if (controller.signal.aborted) return;
      response = { kind: "stopped", reason: { kind: "error" } };
    }
    if (inFlight.current !== controller) return;
    inFlight.current = undefined;

    switch (response.kind) {
      case "ok":
        cache.current.set(normalized, response.results);
        setState({ status: "results", results: response.results });
        break;
      case "stopped":
        setState({ status: "blocked", reason: response.reason });
        gateRef.current.block(response.reason);
        break;
      case "unrecognized":
        setState({ status: "unavailable" });
        break;
    }
  }, []);

  /** Shows `text`'s results: from the cache, or by a search after the pause (`pause: false` sends at once). */
  const searchFor = useCallback(
    (text: string, { pause }: { pause: boolean }) => {
      cancelPending();
      const normalized = normalizeSearchQuery(text);
      if (normalized.length < MIN_SEARCH_CHARS) {
        setState({ status: "idle" });
        return;
      }
      const cached = cache.current.get(normalized);
      if (cached) {
        setState({ status: "results", results: cached });
        return;
      }
      if (!pause) {
        void run(normalized);
        return;
      }
      timer.current = setTimeout(() => {
        timer.current = undefined;
        void run(normalized);
      }, SEARCH_PAUSE_MS);
    },
    [cancelPending, run],
  );

  // A block from anywhere on the page (a price lookup's verification, say)
  // stops searching and shows the message; the user's retry, from here or
  // elsewhere, searches the current text again.
  useEffect(() => {
    const current = activeGate.reason();
    if (current) {
      cancelPending();
      setState({ status: "blocked", reason: current });
    }
    return activeGate.subscribe((next, reason) => {
      if (next === "blocked" && reason) {
        cancelPending();
        setState({ status: "blocked", reason });
      } else if (next === "open") {
        searchFor(queryRef.current, { pause: false });
      }
    });
  }, [activeGate, cancelPending, searchFor]);

  const setQuery = useCallback(
    (text: string) => {
      setQueryValue(text);
      queryRef.current = text;
      // Typing while blocked sends nothing: only "tentar de novo" reopens.
      if (gateRef.current.isBlocked()) return;
      searchFor(text, { pause: true });
    },
    [searchFor],
  );

  const retry = useCallback(() => gateRef.current.retry(), []);

  return { query, state, setQuery, retry };
}

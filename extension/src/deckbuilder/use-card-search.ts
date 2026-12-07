import { useCallback, useEffect, useRef, useState } from "react";
import { normalizeSearchQuery, searchCards, type CardSearchResponse, type CardSearchResult } from "../lib/ligamagic/card-search";
import { createRequestGate, type RequestGate } from "../lib/ligamagic/request-gate";

// Design Decision 6: pacing mirrors LigaMagic's own search bar (3 characters,
// a 250 ms pause), one request in flight per page, a per-page cache, and a
// blocked state after a challenge or error. There is no retry anywhere.

export const MIN_SEARCH_CHARS = 3;
export const SEARCH_PAUSE_MS = 250;

export type CardSearchState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "results"; results: CardSearchResult[] }
  /** A challenge, block or failed request: nothing is sent until the user resolves it. */
  | { status: "blocked" }
  /** LigaMagic's search answered in a shape we don't recognize. */
  | { status: "unavailable" };

export type SearchFn = (text: string, options: { signal: AbortSignal }) => Promise<CardSearchResponse>;

export interface CardSearch {
  query: string;
  state: CardSearchState;
  setQuery(text: string): void;
  /**
   * Called when the user chooses "Ver página original" from the blocked
   * message. Searching resumes the next time they type.
   */
  releaseBlock(): void;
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

  const cancelPending = useCallback(() => {
    if (timer.current !== undefined) clearTimeout(timer.current);
    timer.current = undefined;
    inFlight.current?.abort();
    inFlight.current = undefined;
  }, []);

  useEffect(() => cancelPending, [cancelPending]);

  // A block from anywhere on the page (a price lookup's challenge, say)
  // stops searching and shows the message.
  useEffect(
    () =>
      activeGate.subscribe((next) => {
        if (next !== "blocked") return;
        cancelPending();
        setState({ status: "blocked" });
      }),
    [activeGate, cancelPending],
  );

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
      response = { kind: "error" };
    }
    if (inFlight.current !== controller) return;
    inFlight.current = undefined;

    switch (response.kind) {
      case "ok":
        cache.current.set(normalized, response.results);
        setState({ status: "results", results: response.results });
        break;
      case "challenge":
      case "error":
        setState({ status: "blocked" });
        gateRef.current.block();
        break;
      case "unrecognized":
        setState({ status: "unavailable" });
        break;
    }
  }, []);

  const setQuery = useCallback(
    (text: string) => {
      setQueryValue(text);
      if (!gateRef.current.resume()) return;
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
      timer.current = setTimeout(() => {
        timer.current = undefined;
        void run(normalized);
      }, SEARCH_PAUSE_MS);
    },
    [cancelPending, run],
  );

  const releaseBlock = useCallback(() => gateRef.current.release(), []);

  return { query, state, setQuery, releaseBlock };
}

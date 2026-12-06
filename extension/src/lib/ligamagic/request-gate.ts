// One per page: the blocked state that card search and price lookup share
// (card-search spec, "Blocks and verification challenges are surfaced,
// never bypassed"; design Decisions 6 and 7). After a challenge or error,
// nothing is sent until the user has chosen "Ver página original"
// (`release`) and then acts again (`resume`).

export type GateState = "open" | "blocked" | "released";

export interface RequestGate {
  state(): GateState;
  /** True while requests must not be sent. */
  isBlocked(): boolean;
  /** A challenge or error: stop sending requests. */
  block(): void;
  /** The user chose "Ver página original" to resolve it. */
  release(): void;
  /** The user acted again (typed, added a card): reopen after a release. Returns whether requests may be sent. */
  resume(): boolean;
  subscribe(listener: (state: GateState) => void): () => void;
}

export function createRequestGate(): RequestGate {
  let current: GateState = "open";
  const listeners = new Set<(state: GateState) => void>();
  const set = (next: GateState) => {
    if (next === current) return;
    current = next;
    for (const listener of listeners) listener(current);
  };
  return {
    state: () => current,
    isBlocked: () => current === "blocked",
    block: () => set("blocked"),
    release: () => {
      if (current === "blocked") set("released");
    },
    resume: () => {
      if (current === "released") set("open");
      return current === "open";
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

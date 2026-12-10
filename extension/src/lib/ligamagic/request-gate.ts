// One per page: the blocked state that card search and price lookup share
// (blocks and verification challenges are surfaced, never bypassed). After a
// block, nothing is sent until the user chooses to try again (`retry`):
// there is no automatic retry anywhere.

/** Why LigaMagic stopped answering. */
export type BlockReason =
  /**
   * A verification (captcha, Cloudflare challenge). `url` is the address that
   * was answered with it: opened in a tab, it shows the verification there,
   * where the user can resolve it.
   */
  | { kind: "challenge"; url: string }
  /** Too many requests (HTTP 429): waiting a little is the fix. */
  | { kind: "rate-limited" }
  /** No answer (offline, a network failure) or a server error. */
  | { kind: "error" };

export type GateState = "open" | "blocked";

export interface RequestGate {
  state(): GateState;
  /** Why requests are blocked; undefined while open. */
  reason(): BlockReason | undefined;
  /** True while requests must not be sent. */
  isBlocked(): boolean;
  /**
   * Stop sending requests. While already blocked, a challenge replaces a
   * lesser reason (it is the one the user can act on); otherwise the first
   * reason stays.
   */
  block(reason: BlockReason): void;
  /**
   * The user chose to try again ("Já resolvi, tentar de novo"): reopen, and
   * let each subscriber redo what the block stopped.
   */
  retry(): void;
  subscribe(listener: (state: GateState, reason: BlockReason | undefined) => void): () => void;
}

export function createRequestGate(): RequestGate {
  let current: GateState = "open";
  let currentReason: BlockReason | undefined;
  const listeners = new Set<(state: GateState, reason: BlockReason | undefined) => void>();
  const notify = () => {
    for (const listener of [...listeners]) listener(current, currentReason);
  };
  return {
    state: () => current,
    reason: () => currentReason,
    isBlocked: () => current === "blocked",
    block(reason) {
      if (current === "blocked" && (currentReason?.kind === "challenge" || reason.kind !== "challenge")) return;
      current = "blocked";
      currentReason = reason;
      notify();
    },
    retry() {
      if (current !== "blocked") return;
      current = "open";
      currentReason = undefined;
      notify();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

/** Markers of a verification page answered in place of the content. */
export const CHALLENGE_BODY = /captcha|cf-chl|challenge-platform|verify you are human|verifique que você é humano/i;

/**
 * Reads an answer's status and headers for a block: Cloudflare's
 * `cf-mitigated: challenge` (readable on same-origin answers), 403 and 503
 * (the statuses LigaMagic's edge answers a challenge with), and 429 (a rate
 * limit). `requestUrl` is where the verification can be opened. Undefined when
 * the answer isn't a block (it may still be an error, or a verification page
 * sent with 200: see CHALLENGE_BODY).
 */
export function blockFromResponse(response: Response, requestUrl: string): BlockReason | undefined {
  if (response.headers?.get("cf-mitigated")?.toLowerCase() === "challenge") return { kind: "challenge", url: requestUrl };
  if (response.status === 429) return { kind: "rate-limited" };
  if (response.status === 403 || response.status === 503) return { kind: "challenge", url: requestUrl };
  return undefined;
}

// LigaMagic card search: the same service LigaMagic's
// own header search bar calls in Marketplace mode, sent from the content
// script with the page's origin, no credentials and no added headers.
//
// The service answers `Access-Control-Allow-Origin: *`, so it can't be sent
// cookies: a verification solved in a tab can't vouch for these requests
// (no cookie of the solved verification reaches them). Most blocks it sends
// lack the CORS header and so reach us as a failed request: "stopped" with
// an "error" reason, which the user can retry.

import { blockFromResponse, CHALLENGE_BODY, type BlockReason } from "./request-gate";

export const CARD_SEARCH_ENDPOINT = "https://www.clubedaliga.com.br/api/cardsearch";

export interface CardSearchResult {
  /** LigaMagic's card id, from the entry's `__key`. */
  cardId: number;
  /** The name in the site's primary language (usually Portuguese). */
  namePrimary: string;
  /** The secondary name the search gives, usually the English name. */
  nameSecondary?: string;
}

export type CardSearchResponse =
  | { kind: "ok"; results: CardSearchResult[] }
  /** LigaMagic stopped answering (a verification, a rate limit, a failed request): stop sending until the user retries. */
  | { kind: "stopped"; reason: BlockReason }
  /** A 2xx answer that isn't the JSON shape we know: LigaMagic likely changed its search. */
  | { kind: "unrecognized" };

export type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

const CARD_KEY = /^marketplace:cards:tcg1:(\d+)_\d+$/;

export function normalizeSearchQuery(text: string): string {
  return text.trim().toLowerCase();
}

export function buildCardSearchUrl(text: string): string {
  const params = new URLSearchParams({ tcg: "1", maxQuantity: "8", maintype: "1", query: normalizeSearchQuery(text) });
  return `${CARD_SEARCH_ENDPOINT}?${params.toString()}`;
}

/**
 * Sends one search request. An abort through `signal` rejects with the
 * fetch's AbortError, so callers can tell a superseded search from a result.
 */
export async function searchCards(
  text: string,
  { signal, fetchImpl = fetch }: { signal?: AbortSignal; fetchImpl?: FetchLike } = {},
): Promise<CardSearchResponse> {
  const url = buildCardSearchUrl(text);
  let response: Response;
  try {
    response = await fetchImpl(url, { method: "GET", credentials: "omit", signal });
  } catch (error) {
    if (isAbortError(error)) throw error;
    return FAILED;
  }

  const block = blockFromResponse(response, url);
  if (block) return { kind: "stopped", reason: block };
  if (!response.ok) return FAILED;
  // The endpoint lives on another origin; being redirected elsewhere means
  // an interstitial, not results.
  if (response.redirected && !response.url.startsWith(CARD_SEARCH_ENDPOINT)) return challengeAt(url);

  let body: string;
  try {
    body = await response.text();
  } catch (error) {
    if (isAbortError(error)) throw error;
    return FAILED;
  }
  return parseCardSearchBody(body, url);
}

const FAILED: CardSearchResponse = { kind: "stopped", reason: { kind: "error" } };

function challengeAt(url: string): CardSearchResponse {
  return { kind: "stopped", reason: { kind: "challenge", url } };
}

/**
 * Classifies a 2xx body: the known JSON shape, a verification page, or
 * unrecognized. `url` is the request's, where a verification can be opened.
 */
export function parseCardSearchBody(body: string, url: string = CARD_SEARCH_ENDPOINT): CardSearchResponse {
  let json: unknown;
  try {
    json = JSON.parse(body);
  } catch {
    return CHALLENGE_BODY.test(body) ? challengeAt(url) : { kind: "unrecognized" };
  }
  if (!isRecord(json) || !Array.isArray(json.data)) return { kind: "unrecognized" };

  const results: CardSearchResult[] = [];
  for (const entry of json.data) {
    const result = toCardResult(entry);
    if (result) results.push(result);
  }
  return { kind: "ok", results };
}

const NAMED_ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

/**
 * LigaMagic's search sends names with HTML entities ("Contram&aacute;gica").
 * Decoded as text, never parsed as markup: a DOMParser document is inert (no
 * scripts, no loads) and only its text is read. Where no DOM exists, numeric
 * and basic named entities are still decoded.
 */
export function decodeHtmlEntities(text: string): string {
  if (!text.includes("&")) return text;
  if (typeof DOMParser !== "undefined") {
    return new DOMParser().parseFromString(`<!doctype html><body>${text.replace(/</g, "&lt;")}`, "text/html").body.textContent ?? text;
  }
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, code: string) => {
    if (code[0] === "#") {
      const point = code[1] === "x" || code[1] === "X" ? Number.parseInt(code.slice(2), 16) : Number(code.slice(1));
      return Number.isFinite(point) ? String.fromCodePoint(point) : entity;
    }
    return NAMED_ENTITIES[code.toLowerCase()] ?? entity;
  });
}

function nameField(value: unknown): string {
  return typeof value === "string" ? decodeHtmlEntities(value).trim() : "";
}

function toCardResult(entry: unknown): CardSearchResult | undefined {
  if (!isRecord(entry) || entry.optionFormat !== 1 || typeof entry.__key !== "string") return undefined;
  const key = CARD_KEY.exec(entry.__key);
  const namePrimary = nameField(entry.sNomeIdiomaPrincipal);
  if (!key || !namePrimary) return undefined;
  const nameSecondary = nameField(entry.sNomeIdiomaSecundario);
  // Art Cards aren't playable and don't resolve on Scryfall.
  if (/\(Art Card/i.test(nameSecondary) || /\(Art Card/i.test(namePrimary)) return undefined;
  return {
    cardId: Number(key[1]),
    namePrimary,
    ...(nameSecondary && nameSecondary !== namePrimary ? { nameSecondary } : {}),
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isAbortError(error: unknown): boolean {
  return typeof error === "object" && error !== null && (error as { name?: unknown }).name === "AbortError";
}

// LigaMagic card search (design Decision 5): the same service LigaMagic's
// own header search bar calls in Marketplace mode, sent from the content
// script with the page's origin, no credentials and no added headers.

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
  /** A block, rate limit or verification challenge: stop and send the user to the original page. */
  | { kind: "challenge" }
  /** A failed request (network failure or an unexpected status). */
  | { kind: "error" }
  /** A 2xx answer that isn't the JSON shape we know: LigaMagic likely changed its search. */
  | { kind: "unrecognized" };

export type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

/** Statuses LigaMagic's edge uses for blocks, rate limits and challenges. */
const CHALLENGE_STATUSES = new Set([403, 429, 503]);
const CHALLENGE_BODY = /captcha|cf-chl|challenge-platform|verify you are human|verifique que você é humano/i;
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
  let response: Response;
  try {
    response = await fetchImpl(buildCardSearchUrl(text), { method: "GET", credentials: "omit", signal });
  } catch (error) {
    if (isAbortError(error)) throw error;
    return { kind: "error" };
  }

  if (CHALLENGE_STATUSES.has(response.status)) return { kind: "challenge" };
  if (!response.ok) return { kind: "error" };
  // The endpoint lives on another origin; being redirected elsewhere means
  // an interstitial, not results.
  if (response.redirected && !response.url.startsWith(CARD_SEARCH_ENDPOINT)) return { kind: "challenge" };

  let body: string;
  try {
    body = await response.text();
  } catch (error) {
    if (isAbortError(error)) throw error;
    return { kind: "error" };
  }
  return parseCardSearchBody(body);
}

/** Classifies a 2xx body: the known JSON shape, a challenge page, or unrecognized. */
export function parseCardSearchBody(body: string): CardSearchResponse {
  let json: unknown;
  try {
    json = JSON.parse(body);
  } catch {
    return CHALLENGE_BODY.test(body) ? { kind: "challenge" } : { kind: "unrecognized" };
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

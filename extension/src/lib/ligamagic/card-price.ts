// An added card's price: the lowest `p` across every
// valid printing with a listing, read from the inline `cards_editions` and
// `cards_stock` literals of the card's LigaMagic page. The page's scripts
// never run and its rendered price blocks are never read. The response may
// carry the user's own LigaMagic session header; only the <title> and the
// two literals are read, in memory, and nothing is stored or logged.

import { isBasicLand } from "../deck/types";
import type { FetchLike } from "./card-search";
import { blockFromResponse, CHALLENGE_BODY, type BlockReason, type RequestGate } from "./request-gate";

/**
 * Edition codes that aren't valid for tournament play, each confirmed on a
 * LigaMagic card page. Extend when a new
 * non-tournament printing shows up.
 */
export const INVALID_EDITION_CODES: ReadonlySet<string> = new Set([
  "ced", "cedi", // Collector's Edition, International Collectors' Edition
  "wcd", // World Championship Decks
  "ptd", // Pro Tour Decks
  "30a", "rf30a", // 30th Anniversary Edition and its Retro Frame
  "med", "me2", "me3", "me4", "vma", "tpr", // MTGO only
]);

export type CardPageResult =
  /** `price` is undefined when no valid printing with a listing has a price. */
  | { kind: "ok"; price: number | undefined }
  | { kind: "unrecognized" }
  | { kind: "challenge" };

export type CardPriceResult =
  | { kind: "ok"; price: number | undefined }
  | { kind: "unrecognized" }
  /** LigaMagic stopped answering: the page's requests are now blocked for `reason`. */
  | { kind: "stopped"; reason: BlockReason }
  /** No request was sent: the page's requests are blocked. */
  | { kind: "blocked" }
  /** No request was sent: basic lands are never looked up. */
  | { kind: "basic-land" };

const COMBINING_DIACRITICS = new RegExp(`[${String.fromCharCode(0x0300)}-${String.fromCharCode(0x036f)}]`, "g");

/** Case-, accent- and whitespace-insensitive form of a full card name (all faces). */
export function normalizePriceName(name: string): string {
  return name.normalize("NFD").replace(COMBINING_DIACRITICS, "").replace(/\s+/g, " ").trim().toLowerCase();
}

export function buildCardPageUrl(englishName: string, origin: string): string {
  const params = new URLSearchParams({ view: "cards/card", card: englishName.trim(), tipo: "1" });
  return `${origin}/?${params.toString()}`;
}

/** Reads the price of `requestedName` from a card page's HTML. */
export function parseCardPage(html: string, requestedName: string): CardPageResult {
  const englishName = readEnglishName(html);
  const editions = readLiteral(html, "cards_editions");
  const stock = readLiteral(html, "cards_stock");
  if (englishName === undefined || !Array.isArray(editions) || !Array.isArray(stock)) {
    return CHALLENGE_BODY.test(html) ? { kind: "challenge" } : { kind: "unrecognized" };
  }
  if (normalizePriceName(englishName) !== normalizePriceName(requestedName)) return { kind: "unrecognized" };

  const listed = new Set<string>();
  for (const listing of stock) {
    if (!isRecord(listing)) continue;
    listed.add(`${String(listing.idEdicao)}|${typeof listing.num === "string" ? listing.num : ""}`);
  }
  const hasListing = (editionId: string, num: string) => listed.has(`${editionId}|${num}`) || listed.has(`${editionId}|`);

  let lowest: number | undefined;
  for (const edition of editions) {
    if (!isRecord(edition)) continue;
    const code = typeof edition.code === "string" ? edition.code.toLowerCase() : "";
    if (INVALID_EDITION_CODES.has(code)) continue;
    const editionId = String(edition.id);
    const num = typeof edition.num === "string" ? edition.num : "";
    if (!hasListing(editionId, num)) continue;
    for (const p of extrasPrices(edition.price)) {
      if (lowest === undefined || p < lowest) lowest = p;
    }
  }
  return { kind: "ok", price: lowest };
}

/** Every positive `p` of a printing's `price`, in either its object or array form. */
function extrasPrices(price: unknown): number[] {
  const entries = Array.isArray(price) ? price : isRecord(price) ? Object.values(price) : [];
  const prices: number[] = [];
  for (const entry of entries) {
    if (!isRecord(entry)) continue; // `[]` for extras without offers
    const p = typeof entry.p === "string" || typeof entry.p === "number" ? Number(entry.p) : NaN;
    if (Number.isFinite(p) && p > 0) prices.push(p);
  }
  return prices;
}

/** The English name from "<Portuguese> / <English> | …" or "… / <English> - Busca de Cartas - …". */
function readEnglishName(html: string): string | undefined {
  const raw = /<title>([\s\S]*?)<\/title>/i.exec(html)?.[1];
  if (raw === undefined) return undefined;
  const title = decodeEntities(raw).replace(/\s+/g, " ").trim();
  // A lone " / " separates the two names; split cards use " // " inside a name.
  const match = /^(.+?)(?<!\/) \/ (?!\/)(.+?)\s*(?:\||- Busca de Cartas)/.exec(title);
  return match?.[2]?.trim() || undefined;
}

function decodeEntities(text: string): string {
  return new DOMParser().parseFromString(`<!doctype html><title>${text}</title>`, "text/html").title;
}

/** Parses the JSON literal assigned by `var <name> = …;` without running any script. */
function readLiteral(html: string, name: string): unknown {
  const marker = new RegExp(`var\\s+${name}\\s*=\\s*`).exec(html);
  if (!marker) return undefined;
  const start = marker.index + marker[0].length;
  const open = html[start];
  if (open !== "[" && open !== "{") return undefined;
  let depth = 0;
  let inString = false;
  for (let i = start; i < html.length; i++) {
    const ch = html[i];
    if (inString) {
      if (ch === "\\") i++;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') inString = true;
    else if (ch === "[" || ch === "{") depth++;
    else if (ch === "]" || ch === "}") {
      depth--;
      if (depth === 0) {
        try {
          return JSON.parse(html.slice(start, i + 1));
        } catch {
          return undefined;
        }
      }
    }
  }
  return undefined;
}

export interface CardPriceLookup {
  /** Looks up `englishName`'s price once per page; later calls reuse a found result. */
  lookup(englishName: string): Promise<CardPriceResult>;
  /**
   * Calls `listener` each time the user retries after a block (the shared
   * gate reopens), so lookups the block stopped can be sent again.
   */
  onRetry(listener: () => void): () => void;
}

/**
 * The page's price lookup: one same-origin request per card name, cached for
 * the page's lifetime, and stopped by the shared request gate.
 */
export function createCardPriceLookup({
  gate,
  origin = globalThis.location?.origin ?? "https://www.ligamagic.com.br",
  fetchImpl = (input, init) => fetch(input, init),
}: {
  gate: RequestGate;
  origin?: string;
  fetchImpl?: FetchLike;
}): CardPriceLookup {
  const cache = new Map<string, Promise<CardPriceResult>>();

  async function request(englishName: string): Promise<CardPriceResult> {
    const url = buildCardPageUrl(englishName, origin);
    // Same origin, with the user's cookies: a verification solved on this
    // URL in a tab vouches for the next request.
    const challenge: CardPriceResult = { kind: "stopped", reason: { kind: "challenge", url } };
    const failed: CardPriceResult = { kind: "stopped", reason: { kind: "error" } };
    let response: Response;
    let html: string;
    try {
      response = await fetchImpl(url, { method: "GET", credentials: "same-origin" });
      const block = blockFromResponse(response, url);
      if (block) return { kind: "stopped", reason: block };
      if (!response.ok) return failed;
      if (response.redirected && !new URL(response.url).searchParams.get("view")?.startsWith("cards/card")) return challenge;
      html = await response.text();
    } catch {
      return failed;
    }
    const page = parseCardPage(html, englishName);
    return page.kind === "challenge" ? challenge : page;
  }

  return {
    lookup(englishName) {
      if (isBasicLand(englishName)) return Promise.resolve({ kind: "basic-land" });
      const key = normalizePriceName(englishName);
      const cached = cache.get(key);
      if (cached) return cached;
      if (gate.isBlocked()) return Promise.resolve({ kind: "blocked" });

      const pending = request(englishName).then((result) => {
        if (result.kind === "stopped") gate.block(result.reason);
        // Only a page we could read is reused; a failure may be retried by
        // the user retrying, or adding the card again, once the page is reachable.
        if (result.kind !== "ok") cache.delete(key);
        return result;
      });
      cache.set(key, pending);
      return pending;
    },
    onRetry(listener) {
      return gate.subscribe((state) => {
        if (state === "open") listener();
      });
    },
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

import { normalizeCardName } from "./normalize-name";
import { TimedCache, MemoryStore, type KeyValueStore } from "./cache";
import { parseScryfallManaCost } from "./mana-cost";
import type { CardEnrichment, CardLayout, EnrichmentResult } from "../deck/types";

const SCRYFALL_BASE = "https://api.scryfall.com";
const ENRICHMENT_FRESHNESS_MS = 1000 * 60 * 60 * 24 * 7; // 7 days: card attributes rarely change

interface ScryfallImageUris {
  normal?: string;
}

interface ScryfallCardResponse {
  name: string;
  type_line: string;
  color_identity: string[];
  cmc: number;
  layout: string;
  /** The card's own cost; empty for lands and absent for most multi-faced layouts. */
  mana_cost?: string;
  legalities: Record<string, string>;
  /** Rules text; absent on most multi-faced layouts (see card_faces). */
  oracle_text?: string;
  /** The colors of mana the card can produce, if any. */
  produced_mana?: string[];
  id: string;
  prints_search_uri: string;
  /** Present for single-faced cards; absent for double-faced layouts (see card_faces). */
  image_uris?: ScryfallImageUris;
  /**
   * Present for double-faced/split-style layouts; each face may carry its own
   * image_uris and its own mana_cost (empty string when that face has no
   * printed cost, e.g. a transform card's back face or an MDFC land face).
   */
  card_faces?: Array<{ image_uris?: ScryfallImageUris; mana_cost?: string; type_line?: string; oracle_text?: string }>;
}

const NUMBER_WORDS: Record<string, number> = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };

/** The card's whole rules text, every face's included. */
function oracleText(card: ScryfallCardResponse): string {
  return [card.oracle_text ?? "", ...(card.card_faces ?? []).map((face) => face.oracle_text ?? "")].join("\n");
}

/**
 * Whether the card can be a commander: its front face is a legendary
 * creature, or its text says it can be your commander.
 */
function resolveCanBeCommander(card: ScryfallCardResponse): boolean {
  const front = card.card_faces?.[0]?.type_line ?? card.type_line.split(" // ")[0] ?? card.type_line;
  if (/\bLegendary\b/.test(front) && /\bCreature\b/.test(front)) return true;
  return /can be your commander/i.test(oracleText(card));
}

/** The copies the card's own text allows in a deck ("any number", "up to seven"), if it lifts the limit. */
function resolveDeckCopies(card: ScryfallCardResponse): number | "any" | undefined {
  const text = oracleText(card);
  if (/A deck can have any number of cards named/i.test(text)) return "any";
  const upTo = /A deck can have up to (\w+) cards named/i.exec(text);
  const word = upTo?.[1]?.toLowerCase();
  return word ? NUMBER_WORDS[word] : undefined;
}

interface ScryfallListResponse<T> {
  object: "list";
  data: T[];
  has_more?: boolean;
  next_page?: string;
}

interface ScryfallCollectionResponse {
  data: ScryfallCardResponse[];
}

/** Scryfall's /cards/collection endpoint accepts at most this many identifiers per request. */
const COLLECTION_BATCH_SIZE = 75;

interface ScryfallPrintResponse {
  set: string;
  collector_number: string;
  games: string[];
  promo: boolean;
  digital: boolean;
  border_color: string;
}

export interface EligiblePrinting {
  set: string;
  collectorNumber: string;
}

const KNOWN_LAYOUTS: ReadonlySet<string> = new Set([
  "normal",
  "split",
  "flip",
  "transform",
  "modal_dfc",
  "meld",
  "adventure",
  "leveler",
  "saga",
  "class",
]);

function toCardLayout(layout: string): CardLayout {
  return KNOWN_LAYOUTS.has(layout) ? (layout as CardLayout) : "other";
}

/**
 * Resolves a card's artwork URL. Single-faced cards carry image_uris at the
 * top level; double-faced/split-style layouts have no top-level image_uris
 * at all — the image lives under the first face instead.
 */
function resolveImageUrl(card: ScryfallCardResponse): string | undefined {
  return card.image_uris?.normal ?? card.card_faces?.[0]?.image_uris?.normal;
}

/**
 * Resolves per-face mana costs for a card with more than one face carrying
 * its own real printed cost (double-faced, split, adventure, ...) — the case
 * where LigaMagic's own page markup concatenates both costs with no way to
 * tell them apart. Undefined for a card with zero or one real per-face cost
 * (including a transform card's blank-cost back face, or a meld card, which
 * carries no card_faces mana_cost data at all), or if any face's cost can't
 * be confidently canonicalized — same "absence over wrong data" rule as the
 * rest of mana-cost handling.
 */
function resolveFaceManaCosts(card: ScryfallCardResponse): string[][] | undefined {
  const realCosts = (card.card_faces ?? [])
    .map((face) => face.mana_cost)
    .filter((cost): cost is string => Boolean(cost));
  if (realCosts.length < 2) return undefined;

  const parsed = realCosts.map(parseScryfallManaCost);
  return parsed.every((cost): cost is string[] => Boolean(cost)) ? parsed : undefined;
}

function toEnrichment(card: ScryfallCardResponse): CardEnrichment {
  const manaCost = card.mana_cost ? parseScryfallManaCost(card.mana_cost) : undefined;
  const deckCopies = resolveDeckCopies(card);
  return {
    name: card.name,
    typeLine: card.type_line,
    colorIdentity: card.color_identity,
    cmc: card.cmc,
    layout: toCardLayout(card.layout),
    legalInCommander: card.legalities["commander"] === "legal",
    legalities: { ...card.legalities },
    scryfallId: card.id,
    imageUrl: resolveImageUrl(card),
    faceManaCosts: resolveFaceManaCosts(card),
    ...(manaCost ? { manaCost } : {}),
    canBeCommander: resolveCanBeCommander(card),
    producedMana: [...(card.produced_mana ?? [])],
    ...(deckCopies !== undefined ? { deckCopies } : {}),
  };
}

export interface ScryfallClientOptions {
  fetchImpl?: typeof fetch;
  store?: KeyValueStore;
  enrichmentFreshnessMs?: number;
  /** The pause between per-card (fuzzy) requests; Scryfall asks for 50–100 ms. */
  requestSpacingMs?: number;
  sleep?: (ms: number) => Promise<void>;
}

/** Scryfall's own guidance: 50–100 ms between requests. */
const REQUEST_SPACING_MS = 100;

/**
 * Calls Scryfall's public API directly (no project-owned backend, per the
 * card-data-service capability's direct-fetch design) for card enrichment,
 * Commander 500 legality, and lowest-price-eligible printings, caching
 * results locally to respect Scryfall's fair-use rate limits.
 */
export class ScryfallClient {
  private readonly fetchImpl: typeof fetch;
  private readonly cache: TimedCache<EnrichmentResult>;
  private readonly requestSpacingMs: number;
  private readonly sleep: (ms: number) => Promise<void>;
  /** The lookupCards call in progress: the next one waits, then finds its results cached. */
  private lookupQueue: Promise<unknown> = Promise.resolve();

  constructor(options: ScryfallClientOptions = {}) {
    // fetch is a native method that requires `this` to be the global scope;
    // storing the bare reference and calling it as `this.fetchImpl(...)`
    // rebinds `this` to the class instance and throws "Illegal invocation".
    this.fetchImpl = options.fetchImpl ?? fetch.bind(globalThis);
    this.requestSpacingMs = options.requestSpacingMs ?? REQUEST_SPACING_MS;
    this.sleep = options.sleep ?? ((ms) => new Promise((resolve) => setTimeout(resolve, ms)));
    this.cache = new TimedCache<EnrichmentResult>(
      options.store ?? new MemoryStore(),
      // v2: entries now carry every format's legality (all-ligamagic-formats).
      // v3: and whether the card can be a commander, its copy limit and the mana it makes.
      "scryfall-enrichment-v3",
      options.enrichmentFreshnessMs ?? ENRICHMENT_FRESHNESS_MS,
    );
  }

  async lookupCard(rawName: string): Promise<EnrichmentResult> {
    const normalized = normalizeCardName(rawName);
    const cached = await this.cache.get(normalized);
    if (cached) return cached;

    const result = await this.fetchByFuzzyName(normalized);

    // Only cache stable outcomes; a transient "unavailable" should be retried next time.
    if (result.status !== "unavailable") {
      await this.cache.set(normalized, result);
    }
    return result;
  }

  /**
   * Resolves enrichment for many cards at once via Scryfall's collection
   * endpoint (batched to its per-request identifier limit), which does exact
   * name matching — falling back to the fuzzy per-card lookup only for names
   * a batch didn't resolve. Cuts a full deck (~90 distinct cards) from ~90
   * individual requests to a handful, per card-data-service's spec.
   */
  lookupCards(rawNames: string[]): Promise<Map<string, EnrichmentResult>> {
    // One call at a time: a deck page captured again while its cards are
    // still being looked up (LigaMagic's scripts change the page as it
    // loads) asks for the same cards, and should find them cached instead of
    // sending the same requests to Scryfall a second time.
    const run = this.lookupQueue.then(() => this.lookupCardsNow(rawNames));
    this.lookupQueue = run.catch(() => undefined);
    return run;
  }

  private async lookupCardsNow(rawNames: string[]): Promise<Map<string, EnrichmentResult>> {
    const results = new Map<string, EnrichmentResult>();
    const uncachedRawNames: string[] = [];

    for (const rawName of rawNames) {
      const normalized = normalizeCardName(rawName);
      const cached = await this.cache.get(normalized);
      if (cached) {
        results.set(rawName, cached);
      } else {
        uncachedRawNames.push(rawName);
      }
    }

    // Multiple raw names can normalize to the same card; fetch each
    // distinct normalized name only once.
    const uniqueNormalized = [...new Set(uncachedRawNames.map(normalizeCardName))];
    const resolvedByNormalized = new Map<string, EnrichmentResult>();
    const unresolvedNormalized: string[] = [];

    for (let i = 0; i < uniqueNormalized.length; i += COLLECTION_BATCH_SIZE) {
      const chunk = uniqueNormalized.slice(i, i + COLLECTION_BATCH_SIZE);
      try {
        const response = await this.fetchImpl(`${SCRYFALL_BASE}/cards/collection`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ identifiers: chunk.map((name) => ({ name })) }),
        });
        if (!response.ok) {
          unresolvedNormalized.push(...chunk);
          continue;
        }
        const body = (await response.json()) as ScryfallCollectionResponse;
        const matched = new Set<string>();
        for (const card of body.data) {
          const identifier =
            chunk.find((name) => name.toLowerCase() === card.name.toLowerCase()) ??
            normalizeCardName(card.name);
          resolvedByNormalized.set(identifier, { status: "ok", card: toEnrichment(card) });
          matched.add(identifier);
        }
        for (const name of chunk) {
          if (!matched.has(name)) unresolvedNormalized.push(name);
        }
      } catch {
        unresolvedNormalized.push(...chunk);
      }
    }

    // Fuzzy fallback, scoped to only what the batch couldn't resolve, one
    // request at a time and spaced out; once Scryfall says "too many
    // requests" (429), the rest wait for a later lookup instead.
    let rateLimited = false;
    for (const [index, normalized] of unresolvedNormalized.entries()) {
      if (rateLimited) {
        resolvedByNormalized.set(normalized, { status: "unavailable" });
        continue;
      }
      if (index > 0 && this.requestSpacingMs > 0) await this.sleep(this.requestSpacingMs);
      const lookup = await this.fuzzyLookup(normalized);
      rateLimited = lookup.rateLimited;
      resolvedByNormalized.set(normalized, lookup.result);
    }

    for (const [normalized, result] of resolvedByNormalized) {
      if (result.status !== "unavailable") {
        await this.cache.set(normalized, result);
      }
    }

    for (const rawName of uncachedRawNames) {
      const normalized = normalizeCardName(rawName);
      results.set(rawName, resolvedByNormalized.get(normalized) ?? { status: "unavailable" });
    }

    return results;
  }

  private async fetchByFuzzyName(normalized: string): Promise<EnrichmentResult> {
    return (await this.fuzzyLookup(normalized)).result;
  }

  private async fuzzyLookup(normalized: string): Promise<{ result: EnrichmentResult; rateLimited: boolean }> {
    try {
      const response = await this.fetchImpl(
        `${SCRYFALL_BASE}/cards/named?fuzzy=${encodeURIComponent(normalized)}`,
      );
      if (response.status === 404) return { result: { status: "not-found" }, rateLimited: false };
      if (!response.ok) return { result: { status: "unavailable" }, rateLimited: response.status === 429 };
      const card = (await response.json()) as ScryfallCardResponse;
      return { result: { status: "ok", card: toEnrichment(card) }, rateLimited: false };
    } catch {
      return { result: { status: "unavailable" }, rateLimited: false };
    }
  }

  /**
   * Returns the set of printings eligible for Commander 500's lowest-price
   * comparison: real paper printings with a comparable LigaMagic listing,
   * excluding digital-only and promo-only prints.
   */
  async lookupEligiblePrintings(scryfallId: string): Promise<EligiblePrinting[] | undefined> {
    try {
      const cardResponse = await this.fetchImpl(`${SCRYFALL_BASE}/cards/${scryfallId}`);
      if (!cardResponse.ok) return undefined;
      const card = (await cardResponse.json()) as ScryfallCardResponse;

      const printings: EligiblePrinting[] = [];
      let nextUrl: string | undefined = card.prints_search_uri;
      while (nextUrl) {
        const printsResponse: Response = await this.fetchImpl(nextUrl);
        if (!printsResponse.ok) break;
        const page = (await printsResponse.json()) as ScryfallListResponse<ScryfallPrintResponse>;
        for (const print of page.data) {
          if (print.digital) continue;
          if (print.promo) continue;
          if (!print.games.includes("paper")) continue;
          printings.push({ set: print.set, collectorNumber: print.collector_number });
        }
        nextUrl = page.has_more ? page.next_page : undefined;
      }
      return printings;
    } catch {
      return undefined;
    }
  }
}

import type { SearchFn } from "../deckbuilder/use-card-search";
import { normalizeSearchQuery } from "../lib/ligamagic/card-search";
import type { CardEnrichment, EnrichmentResult } from "../lib/deck/types";
import searchCards from "./demo-search-cards.json";

/**
 * The demo's card search, simulated: the demo runs offline, outside
 * LigaMagic, so it searches a short fixed list of cards (not in the sample
 * deck) whose Scryfall data was captured once into demo-search-cards.json.
 */
const DEMO_SEARCH_CARDS = searchCards as unknown as CardEnrichment[];

/** A short pause, so the search feels like the extension's. */
const SEARCH_DELAY_MS = 150;

export const searchDemoCards: SearchFn = async (text) => {
  await new Promise((resolve) => setTimeout(resolve, SEARCH_DELAY_MS));
  const query = normalizeSearchQuery(text);
  return {
    kind: "ok",
    results: DEMO_SEARCH_CARDS.filter((card) => card.name.toLowerCase().includes(query)).map((card, index) => ({
      cardId: index + 1,
      namePrimary: card.name,
    })),
  };
};

/** The demo's stand-in for Scryfall's lookup: the search's cards' captured data. */
export function lookupDemoCard(name: string): EnrichmentResult {
  const card = DEMO_SEARCH_CARDS.find((c) => c.name === name);
  return card ? { status: "ok", card } : { status: "not-found" };
}

export async function lookupDemoCards(names: string[]): Promise<Record<string, EnrichmentResult>> {
  return Object.fromEntries(names.map((name) => [name, lookupDemoCard(name)]));
}

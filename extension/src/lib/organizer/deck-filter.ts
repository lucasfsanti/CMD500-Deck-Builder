import type { DeckCard } from "../deck/types";
import { primaryType, TYPE_ORDER } from "./group-sort";

/** A color of the filter: the five colors, plus colorless ("C"). */
export type FilterColor = "W" | "U" | "B" | "R" | "G" | "C";
export type FilterType = (typeof TYPE_ORDER)[number];

/** The highest mana-value chip; it stands for that value and every one above it ("7+"). */
export const CMC_FILTER_MAX = 7;

/**
 * A part of a chart clicked to filter the deck by (deck-analytics): the
 * cards it counted when it was clicked.
 */
export interface ChartSelection {
  /** Which part of which chart, e.g. "curve:2:U"; a second click on it clears it. */
  key: string;
  /** What it shows, e.g. "Custo 2 · Azul". */
  label: string;
  cardIds: string[];
}

/**
 * The deck filter (deck-organizer): narrows what every zone shows. Each
 * category left empty filters nothing; a card shows when it matches every
 * category in use. Within a category the choices are alternatives (any of
 * the chosen colors, any of the chosen types, any of the chosen mana values).
 * Budget, count, legality and the charts always use the whole deck.
 */
export interface DeckFilter {
  /** Part of the card's English or Portuguese name. */
  name: string;
  /** The card's color identity holds any of these; "C" matches a colorless card. */
  colors: FilterColor[];
  /** The card's mana value is any of these; CMC_FILTER_MAX also matches every higher value. */
  cmc: number[];
  /** The card's type line holds any of these types. */
  types: FilterType[];
  /** The price range, as typed ("10", "2,50"); empty for no bound. */
  priceMin: string;
  priceMax: string;
  /** A chart's bar or segment: only its cards show. */
  chart?: ChartSelection;
}

export const EMPTY_DECK_FILTER: DeckFilter = { name: "", colors: [], cmc: [], types: [], priceMin: "", priceMax: "" };

/** A typed price ("2,50", "R$ 10", "3.5") as a number, or undefined when empty or not a number. */
export function parsePriceInput(text: string): number | undefined {
  const cleaned = text.replace(/R\$/i, "").trim().replace(",", ".");
  if (!cleaned) return undefined;
  const value = Number(cleaned);
  return Number.isFinite(value) && value >= 0 ? value : undefined;
}

/** Whether a card's English or Portuguese name contains the filter text. */
export function matchesNameFilter(card: DeckCard, filterText: string): boolean {
  const needle = filterText.trim().toLowerCase();
  if (!needle) return true;
  return card.name.toLowerCase().includes(needle) || (card.pageNamePt?.toLowerCase().includes(needle) ?? false);
}

/** How many of the filter's categories (name, color, mana value, type, price, chart) are in use. */
export function activeFilterCount(filter: DeckFilter): number {
  return [
    filter.name.trim() !== "",
    filter.colors.length > 0,
    filter.cmc.length > 0,
    filter.types.length > 0,
    parsePriceInput(filter.priceMin) !== undefined || parsePriceInput(filter.priceMax) !== undefined,
    filter.chart !== undefined,
  ].filter(Boolean).length;
}

export function isDeckFilterActive(filter: DeckFilter): boolean {
  return activeFilterCount(filter) > 0;
}

function matchesColors(card: DeckCard, colors: FilterColor[]): boolean {
  if (colors.length === 0) return true;
  const identity = card.enrichment?.colorIdentity;
  if (!identity) return false;
  if (identity.length === 0) return colors.includes("C");
  return identity.some((c) => colors.includes(c as FilterColor));
}

function matchesCmc(card: DeckCard, cmc: number[]): boolean {
  if (cmc.length === 0) return true;
  const value = card.enrichment?.cmc;
  if (value === undefined) return false;
  const bucket = Math.min(Math.floor(value), CMC_FILTER_MAX);
  return cmc.includes(bucket);
}

function matchesTypes(card: DeckCard, types: FilterType[]): boolean {
  if (types.length === 0) return true;
  const typeLine = card.enrichment?.typeLine;
  if (!typeLine) return false;
  return types.some((type) => (type === "Other" ? primaryType(typeLine) === "Other" : typeLine.includes(type)));
}

function matchesPrice(card: DeckCard, priceMin: string, priceMax: string): boolean {
  const min = parsePriceInput(priceMin);
  const max = parsePriceInput(priceMax);
  if (min === undefined && max === undefined) return true;
  const price = card.pageLowestPrice;
  if (price === undefined) return false;
  return (min === undefined || price >= min) && (max === undefined || price <= max);
}

/**
 * Whether a card shows under the filter. A card not yet read from Scryfall
 * (no color, mana value or type) shows only while those categories are unused.
 */
export function matchesDeckFilter(card: DeckCard, filter: DeckFilter): boolean {
  return (
    matchesNameFilter(card, filter.name) &&
    matchesColors(card, filter.colors) &&
    matchesCmc(card, filter.cmc) &&
    matchesTypes(card, filter.types) &&
    matchesPrice(card, filter.priceMin, filter.priceMax) &&
    (filter.chart === undefined || filter.chart.cardIds.includes(card.id))
  );
}

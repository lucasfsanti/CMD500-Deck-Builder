import type { DeckCard } from "../deck/types";
import { primaryType, TYPE_ORDER, TYPE_DISPLAY_LABELS } from "../organizer/group-sort";
import { CMC_FILTER_MAX } from "../organizer/deck-filter";

/**
 * The deck's charts (deck-analytics): the mana curve, the types and the
 * color balance of Main Deck, each bar split into series a legend names.
 */

/** A card's color, as the charts split it: one of the five colors, multicolor or colorless. */
export type ColorSeries = "W" | "U" | "B" | "R" | "G" | "M" | "C";
/** What the curve can be split by instead: permanents and spells. */
export type KindSeries = "permanent" | "spell";
export type SeriesKey = ColorSeries | KindSeries;

export interface SeriesInfo {
  key: SeriesKey;
  label: string;
  /** The CSS color its segments are drawn in. */
  color: string;
}

export const COLOR_SERIES: readonly SeriesInfo[] = [
  { key: "W", label: "Branco", color: "var(--lmde-mana-w)" },
  { key: "U", label: "Azul", color: "var(--lmde-mana-u)" },
  { key: "B", label: "Preto", color: "var(--lmde-mana-b)" },
  { key: "R", label: "Vermelho", color: "var(--lmde-mana-r)" },
  { key: "G", label: "Verde", color: "var(--lmde-mana-g)" },
  { key: "M", label: "Multicolor", color: "var(--lmde-mana-gold)" },
  { key: "C", label: "Incolor", color: "var(--lmde-mana-c)" },
];

export const KIND_SERIES: readonly SeriesInfo[] = [
  { key: "permanent", label: "Permanentes", color: "var(--lmde-chart-permanent)" },
  { key: "spell", label: "Mágicas", color: "var(--lmde-chart-spell)" },
];

export interface Segment {
  series: SeriesKey;
  /** Copies, each card's quantity counted. */
  count: number;
  cards: DeckCard[];
}

/** One bar of a chart: a mana value, or a type. */
export interface StatBar {
  key: string;
  label: string;
  total: number;
  /** In the series' order, the empty ones left out. */
  segments: Segment[];
}

/** Only Main Deck counts toward the charts. */
function mainDeck(cards: DeckCard[]): DeckCard[] {
  return cards.filter((c) => c.zone === "mainDeck" && c.enrichment);
}

function isLand(card: DeckCard): boolean {
  return primaryType(card.enrichment?.typeLine) === "Land";
}

export function colorSeriesOf(card: DeckCard): ColorSeries {
  const identity = card.enrichment?.colorIdentity ?? [];
  if (identity.length === 0) return "C";
  if (identity.length > 1) return "M";
  return identity[0] as ColorSeries;
}

/** Instants and sorceries are spells; everything else stays on the battlefield. */
export function kindSeriesOf(card: DeckCard): KindSeries {
  return /\b(Instant|Sorcery)\b/.test(card.enrichment?.typeLine ?? "") ? "spell" : "permanent";
}

function toBar(key: string, label: string, cards: DeckCard[], seriesOf: (card: DeckCard) => SeriesKey, order: readonly SeriesInfo[]): StatBar {
  const segments = order
    .map((info): Segment => {
      const inSeries = cards.filter((c) => seriesOf(c) === info.key);
      return { series: info.key, count: inSeries.reduce((n, c) => n + c.quantity, 0), cards: inSeries };
    })
    .filter((s) => s.count > 0);
  return { key, label, total: segments.reduce((n, s) => n + s.count, 0), segments };
}

/** The mana value bucket a card's curve column is: 0 to 6, then 7 for "7+" (as in the deck filter). */
export function manaValueBucket(card: DeckCard): number {
  return Math.min(Math.floor(card.enrichment?.cmc ?? 0), CMC_FILTER_MAX);
}

/**
 * The mana curve: a column for each mana value from 0 to "7+", lands left
 * out (a land's 0 isn't a free spell's), each split by color or by
 * permanents and spells.
 */
export function manaCurve(cards: DeckCard[], split: "color" | "kind"): StatBar[] {
  const spells = mainDeck(cards).filter((c) => !isLand(c));
  return Array.from({ length: CMC_FILTER_MAX + 1 }, (_, value) =>
    toBar(
      String(value),
      value === CMC_FILTER_MAX ? `${value}+` : String(value),
      spells.filter((c) => manaValueBucket(c) === value),
      split === "color" ? colorSeriesOf : kindSeriesOf,
      split === "color" ? COLOR_SERIES : KIND_SERIES,
    ),
  );
}

/** The types in the deck, each split by color. */
export function typeBars(cards: DeckCard[]): StatBar[] {
  const deck = mainDeck(cards);
  return TYPE_ORDER.map((type) =>
    toBar(type, TYPE_DISPLAY_LABELS[type], deck.filter((c) => primaryType(c.enrichment?.typeLine) === type), colorSeriesOf, COLOR_SERIES),
  ).filter((bar) => bar.total > 0);
}

export interface ManaValueAverage {
  /** Over the spells, lands left out. */
  withoutLands: number;
  /** Over every card, lands counted at 0. */
  withLands: number;
}

/** The deck's average mana value, with and without its lands; undefined for an empty deck. */
export function averageManaValue(cards: DeckCard[]): ManaValueAverage | undefined {
  const deck = mainDeck(cards);
  const copies = (list: DeckCard[]) => list.reduce((n, c) => n + c.quantity, 0);
  const value = (list: DeckCard[]) => list.reduce((n, c) => n + (c.enrichment?.cmc ?? 0) * c.quantity, 0);
  const spells = deck.filter((c) => !isLand(c));
  if (copies(deck) === 0) return undefined;
  return {
    withoutLands: copies(spells) ? value(spells) / copies(spells) : 0,
    withLands: value(deck) / copies(deck),
  };
}

/** The mana colors the balance compares, colorless included. */
export type ManaColor = "W" | "U" | "B" | "R" | "G" | "C";
const MANA_COLORS: readonly ManaColor[] = ["W", "U", "B", "R", "G", "C"];

export interface ColorBalanceRow {
  color: ManaColor;
  label: string;
  /** Mana symbols of this color in the spells' costs (a hybrid counts for both colors). */
  pips: number;
  pipShare: number;
  /** Cards that can produce this color, each copy counted. */
  sources: number;
  sourceShare: number;
  pipCards: DeckCard[];
  sourceCards: DeckCard[];
}

export interface ColorBalance {
  rows: ColorBalanceRow[];
  /** Lands whose mana Scryfall hasn't said (older saved data, as the demo's was). */
  unknownSources: number;
}

const BASIC_PRODUCES: Record<string, ManaColor> = { Plains: "W", Island: "U", Swamp: "B", Mountain: "R", Forest: "G", Wastes: "C" };

/** The card's cost as symbol codes: its front face's, for a card with more than one. */
function costSymbols(card: DeckCard): string[] {
  return card.enrichment?.faceManaCosts?.[0] ?? card.pageManaCostSymbols ?? card.enrichment?.manaCost ?? [];
}

/** The colors one symbol asks for: "G" → G, "GU" (hybrid) → G and U, "BP" (Phyrexian) → B, "C" → C, "2" → none. */
function symbolColors(symbol: string): ManaColor[] {
  if (symbol === "C") return ["C"];
  return [...symbol].filter((ch): ch is ManaColor => "WUBRG".includes(ch));
}

function produces(card: DeckCard): ManaColor[] | undefined {
  const produced = card.enrichment?.producedMana;
  if (produced) return produced.filter((c): c is ManaColor => (MANA_COLORS as readonly string[]).includes(c));
  const basic = BASIC_PRODUCES[card.name.trim()];
  return basic ? [basic] : undefined;
}

/**
 * The color balance, as on Moxfield and Archidekt: for each color, its share
 * of the mana symbols in the spells' costs beside its share of the deck's
 * mana sources (lands and anything else that makes mana), to see whether the
 * mana base follows what the spells ask for.
 */
export function colorBalance(cards: DeckCard[]): ColorBalance {
  const deck = mainDeck(cards);
  const pips = new Map<ManaColor, { count: number; cards: DeckCard[] }>();
  const sources = new Map<ManaColor, { count: number; cards: DeckCard[] }>();
  const add = (map: typeof pips, color: ManaColor, card: DeckCard, count: number) => {
    const entry = map.get(color) ?? { count: 0, cards: [] };
    entry.count += count;
    if (!entry.cards.includes(card)) entry.cards.push(card);
    map.set(color, entry);
  };
  let unknownSources = 0;
  for (const card of deck) {
    if (!isLand(card)) {
      for (const symbol of costSymbols(card)) {
        for (const color of symbolColors(symbol)) add(pips, color, card, card.quantity);
      }
    }
    const made = produces(card);
    if (made === undefined) {
      if (isLand(card)) unknownSources += card.quantity;
      continue;
    }
    for (const color of made) add(sources, color, card, card.quantity);
  }
  const total = (map: typeof pips) => [...map.values()].reduce((n, e) => n + e.count, 0);
  const pipTotal = total(pips);
  const sourceTotal = total(sources);
  const rows = MANA_COLORS.map((color): ColorBalanceRow => {
    const p = pips.get(color);
    const s = sources.get(color);
    return {
      color,
      label: COLOR_SERIES.find((c) => c.key === color)!.label,
      pips: p?.count ?? 0,
      pipShare: pipTotal ? (p?.count ?? 0) / pipTotal : 0,
      sources: s?.count ?? 0,
      sourceShare: sourceTotal ? (s?.count ?? 0) / sourceTotal : 0,
      pipCards: p?.cards ?? [],
      sourceCards: s?.cards ?? [],
    };
  }).filter((row) => row.pips > 0 || row.sources > 0);
  return { rows, unknownSources };
}

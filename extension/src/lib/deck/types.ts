export const ZONES = ["comandante", "comandanteParceiro", "mainDeck", "sideboard", "maybeboard"] as const;

export type Zone = (typeof ZONES)[number];

/** Comandante and Comandante Parceiro: one card each, saved without a quantity. */
export function isCommanderZone(zone: Zone): boolean {
  return zone === "comandante" || zone === "comandanteParceiro";
}

import type { FormatRules } from "../format/formats";

/**
 * The axis the deck organizer groups a zone's cards by; "type" is the
 * default. Lives here (rather than in organizer/group-sort.ts, which
 * re-exports it) so DeckCard.customOrder can reference it without a reverse
 * dependency from this low-level module onto the organizer's algorithms.
 */
export type GroupingAxis = "type" | "color" | "cmc";

export interface CapturedCard {
  id: string;
  name: string;
  quantity: number;
  zone: Zone;
  /** Lowest price shown on the LigaMagic page, in BRL. Undefined when the page did not show one. */
  pageLowestPrice: number | undefined;
  /** Artwork URL embedded directly in LigaMagic's own page DOM. Always available for a real card; no Scryfall dependency. */
  pageImageUrl: string | undefined;
  /** Ordered mana-symbol codes (e.g. ["2", "G", "U", "R"]) decoded from LigaMagic's own page DOM. Undefined for cards with no shown cost (e.g. lands) or an unrecognized symbol; no Scryfall dependency. */
  pageManaCostSymbols: string[] | undefined;
  /** LigaMagic's own Portuguese display name for this card, captured from the page's link text. Undefined only if the page's markup could not be parsed at all. */
  pageNamePt: string | undefined;
}

export type CardLayout =
  | "normal"
  | "split"
  | "flip"
  | "transform"
  | "modal_dfc"
  | "meld"
  | "adventure"
  | "leveler"
  | "saga"
  | "class"
  | "other";

export interface CardEnrichment {
  name: string;
  typeLine: string;
  colorIdentity: string[];
  cmc: number;
  layout: CardLayout;
  legalInCommander: boolean;
  /**
   * Scryfall's legality for every format it reports (e.g. { modern: "legal",
   * vintage: "restricted" }), read by the deck's own format
   * (all-ligamagic-formats). Optional so a hand-built enrichment without it
   * still type-checks; the client always sets it.
   */
  legalities?: Record<string, string>;
  /** Scryfall id of this specific printing; used only for the printings lookup. */
  scryfallId: string;
  /** Card artwork for card-visual-view. Undefined when Scryfall has no image for this card. */
  imageUrl: string | undefined;
  /**
   * Each face's own canonical mana-symbol codes (e.g. [["2","G","U"], ["1","G","U"]]),
   * for a card with more than one face carrying a real printed cost (double-faced,
   * split, adventure). Undefined for a card with zero or one real per-face cost —
   * including a transform card's blank-cost back face, or a meld card.
   */
  faceManaCosts: string[][] | undefined;
  /**
   * The card's own mana-symbol codes from Scryfall, for a card added through
   * search, which has no LigaMagic page symbols. Optional so enrichments
   * cached before it existed stay valid.
   */
  manaCost?: string[];
  /**
   * Whether the card can be a commander: a legendary creature, or a card
   * whose text says it can be your commander. Optional: enrichments cached
   * before it existed don't have it (deck-validation then reads the type line).
   */
  canBeCommander?: boolean;
  /**
   * How many copies a deck may hold when the card's text lifts the usual
   * limit ("A deck can have any number of cards named…", "…up to seven…").
   * Undefined: the format's own limit.
   */
  deckCopies?: number | "any";
  /**
   * The colors of mana the card can produce (W, U, B, R, G, C), from
   * Scryfall: the deck's mana sources; empty for a card that makes none.
   * Optional: older saved data may not have it.
   */
  producedMana?: string[];
}

export type EnrichmentResult =
  | { status: "ok"; card: CardEnrichment }
  | { status: "not-found" }
  | { status: "unavailable" };

export interface DeckCard extends CapturedCard {
  enrichment: CardEnrichment | undefined;
  enrichmentStatus: "pending" | "ok" | "not-found" | "unavailable";
  /**
   * A manually-set position within the group this card fell into the last
   * time the user reordered that group (deck-organizer's custom-group-order
   * requirement). Only meaningful when `axis` matches the zone's *currently
   * active* grouping axis and `groupKey` matches the card's current group
   * (CardGroup.type) under that axis — a mismatch means the card's custom
   * rank is dormant (from a different grouping axis) or stale, and the card
   * falls back to being sorted by the active sort axis instead.
   */
  customOrder?: { axis: GroupingAxis; groupKey: string; rank: number };
  /**
   * Set when the user typed this card's price (deck-organizer's manual price
   * edit). LigaMagic has no field for it, so a save carries it over by card
   * name (ligamagic-deck-save, "Manual prices survive a save").
   */
  manualPrice?: true;
}

export interface Deck {
  format: FormatRules;
  cards: DeckCard[];
}

export function isBasicLand(name: string): boolean {
  const basics = new Set(["Plains", "Island", "Swamp", "Mountain", "Forest", "Wastes"]);
  return basics.has(name.trim());
}

import type { DeckCard } from "../deck/types";
import type { FormatRules } from "../format/formats";
import { lookupCommander500DuelCategory } from "../banlist/commander-500-duel";

const COMMANDER_ZONES = new Set(["comandante", "comandanteParceiro"]);

/** Scryfall's values that allow a card in a deck ("restricted" allows one copy). */
const ALLOWED = new Set(["legal", "restricted"]);

export interface LegalityResult {
  /**
   * "unknown": a Scryfall-backed check could not resolve every card yet.
   * "unchecked": the format has no legality data, so nothing is checked.
   */
  status: "ok" | "unknown" | "unchecked";
  illegalCardIds: ReadonlySet<string>;
}

function isIllegalOnScryfall(card: DeckCard, key: string): boolean {
  const enrichment = card.enrichment!;
  const value = enrichment.legalities?.[key];
  // An enrichment without the map (built before it existed) still knows Commander.
  if (value === undefined) return key === "commander" ? !enrichment.legalInCommander : false;
  return !ALLOWED.has(value);
}

function checkScryfall(cards: DeckCard[], key: string): LegalityResult {
  const illegalCardIds = new Set<string>();
  // "pending" (still loading) counts as unresolved too, not just
  // "unavailable" (gave up) — otherwise the panel could briefly report a
  // confident "no illegal cards" before every card has actually been
  // checked, which is exactly the false-legal-by-default the spec forbids.
  let anyUnresolved = false;

  for (const card of cards) {
    if (card.enrichmentStatus === "pending" || card.enrichmentStatus === "unavailable") {
      anyUnresolved = true;
      continue;
    }
    if (card.enrichment && isIllegalOnScryfall(card, key)) {
      illegalCardIds.add(card.id);
    }
  }

  return { status: anyUnresolved ? "unknown" : "ok", illegalCardIds };
}

function checkCommander500Duel(cards: DeckCard[]): LegalityResult {
  const illegalCardIds = new Set<string>();

  for (const card of cards) {
    const category = lookupCommander500DuelCategory(card.name);
    const isInCommanderZone = COMMANDER_ZONES.has(card.zone);

    if (category === "banned-in-deck" || category === "banned-as-companion") {
      illegalCardIds.add(card.id);
    } else if (category === "banned-as-commander" && isInCommanderZone) {
      illegalCardIds.add(card.id);
    }
  }

  // Bundled dataset: always available offline, never "unknown".
  return { status: "ok", illegalCardIds };
}

/**
 * Checks every card in the deck against its format, per format-legality's
 * spec: a format Scryfall covers reads Scryfall's live per-card legality for
 * that format; Duel Commander 500 reads the bundled offline dataset,
 * including the banned-as-commander-only distinction for the commander
 * zones; any other format is not checked.
 */
export function checkLegality(cards: DeckCard[], format: FormatRules): LegalityResult {
  switch (format.legality.kind) {
    case "scryfall":
      return checkScryfall(cards, format.legality.key);
    case "duel500-banlist":
      return checkCommander500Duel(cards);
    case "none":
      return { status: "unchecked", illegalCardIds: new Set() };
  }
}

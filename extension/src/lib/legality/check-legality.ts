import type { DeckCard } from "../deck/types";
import type { FormatRules } from "../format/formats";
import { lookupCommander500DuelCategory } from "../banlist/commander-500-duel";

const COMMANDER_ZONES = new Set(["comandante", "comandanteParceiro"]);

/** Scryfall's values that allow a card in a deck ("restricted" allows one copy). */
const ALLOWED = new Set(["legal", "restricted"]);

/**
 * Why a card is illegal: banned, not legal in the format at all, or, in Duel
 * Commander 500, banned only as a commander or as a companion.
 */
export type IllegalReason = "banned" | "not-legal" | "banned-as-commander" | "banned-as-companion";

export interface LegalityResult {
  /**
   * "unknown": a Scryfall-backed check could not resolve every card yet.
   * "unchecked": the format has no legality data, so nothing is checked.
   */
  status: "ok" | "unknown" | "unchecked";
  illegalCardIds: ReadonlySet<string>;
  /** Why each illegal card is illegal. Optional so a hand-built result still type-checks. */
  reasons?: ReadonlyMap<string, IllegalReason>;
}

/** Why the card is illegal on Scryfall in this format, or undefined when it is allowed. */
function illegalOnScryfall(card: DeckCard, key: string): IllegalReason | undefined {
  const enrichment = card.enrichment!;
  const value = enrichment.legalities?.[key];
  // An enrichment without the map (built before it existed) still knows Commander.
  if (value === undefined) return key === "commander" && !enrichment.legalInCommander ? "not-legal" : undefined;
  if (ALLOWED.has(value)) return undefined;
  return value === "banned" ? "banned" : "not-legal";
}

function checkScryfall(cards: DeckCard[], key: string): LegalityResult {
  const illegalCardIds = new Set<string>();
  const reasons = new Map<string, IllegalReason>();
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
    const reason = card.enrichment ? illegalOnScryfall(card, key) : undefined;
    if (reason) {
      illegalCardIds.add(card.id);
      reasons.set(card.id, reason);
    }
  }

  return { status: anyUnresolved ? "unknown" : "ok", illegalCardIds, reasons };
}

function checkCommander500Duel(cards: DeckCard[]): LegalityResult {
  const illegalCardIds = new Set<string>();
  const reasons = new Map<string, IllegalReason>();

  for (const card of cards) {
    const category = lookupCommander500DuelCategory(card.name);
    const isInCommanderZone = COMMANDER_ZONES.has(card.zone);

    let reason: IllegalReason | undefined;
    if (category === "banned-in-deck") reason = "banned";
    else if (category === "banned-as-companion") reason = "banned-as-companion";
    else if (category === "banned-as-commander" && isInCommanderZone) reason = "banned-as-commander";
    if (reason) {
      illegalCardIds.add(card.id);
      reasons.set(card.id, reason);
    }
  }

  // Bundled dataset: always available offline, never "unknown".
  return { status: "ok", illegalCardIds, reasons };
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
      return { status: "unchecked", illegalCardIds: new Set(), reasons: new Map() };
  }
}

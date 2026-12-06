import { isBasicLand, type DeckCard, type GroupingAxis, type Zone } from "../deck/types";

export interface MoveResult {
  cards: DeckCard[];
  error?: string;
}

const COMMANDER_ZONES: ReadonlySet<Zone> = new Set(["comandante", "comandanteParceiro"]);
const COMMANDER_ZONE_LABEL: Record<string, string> = {
  comandante: "Comandante",
  comandanteParceiro: "Comandante Parceiro",
};

function commanderZoneFullMessage(zone: Zone): string {
  return `${COMMANDER_ZONE_LABEL[zone]} já tem um comandante. Apenas um comandante parceiro pode ser adicionado, e somente no slot Comandante Parceiro.`;
}

const sameName = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

export type AddCardOutcome =
  | { kind: "added"; cards: DeckCard[]; cardId: string }
  /** A non-basic card already in the deck: the deck keeps its single copy. */
  | { kind: "duplicate"; cards: DeckCard[]; message: string }
  /** The zone can't take it (commander cardinality). */
  | { kind: "rejected"; cards: DeckCard[]; message: string };

/**
 * Adds a card to a zone, per card-search's "User adds a search result to a
 * chosen zone": the same commander-cardinality rule as `moveCard`, and, in a
 * singleton format, the singleton rule. A basic land already in that zone
 * (or, outside singleton formats, any card) gets one more copy instead of a
 * second entry.
 */
export function addCard(cards: DeckCard[], card: DeckCard, zone: Zone, singleton = true): AddCardOutcome {
  if (isBasicLand(card.name) || (!singleton && !COMMANDER_ZONES.has(zone))) {
    const existing = cards.find((c) => c.zone === zone && sameName(c.name, card.name));
    if (existing) {
      return {
        kind: "added",
        cards: cards.map((c) => (c.id === existing.id ? { ...c, quantity: c.quantity + 1 } : c)),
        cardId: existing.id,
      };
    }
  } else if (singleton && cards.some((c) => sameName(c.name, card.name))) {
    return { kind: "duplicate", cards, message: `${card.name} já está no deck.` };
  }

  if (COMMANDER_ZONES.has(zone) && cards.some((c) => c.zone === zone)) {
    return { kind: "rejected", cards, message: commanderZoneFullMessage(zone) };
  }

  return { kind: "added", cards: [...cards, { ...card, zone, quantity: 1 }], cardId: card.id };
}

/**
 * Moves a card to a new zone, per deck-organizer's drag-and-drop and
 * commander-cardinality requirements. Comandante and Comandante Parceiro
 * each accept at most one card; a drop that would exceed that is rejected
 * with an explanatory message and the deck is returned unchanged.
 */
export function moveCard(cards: DeckCard[], cardId: string, toZone: Zone): MoveResult {
  const card = cards.find((c) => c.id === cardId);
  if (!card) return { cards, error: "Carta não encontrada." };
  if (card.zone === toZone) return { cards };

  if (COMMANDER_ZONES.has(toZone)) {
    const occupant = cards.find((c) => c.zone === toZone && c.id !== cardId);
    if (occupant) return { cards, error: commanderZoneFullMessage(toZone) };
  }

  return {
    cards: cards.map((c) => (c.id === cardId ? { ...c, zone: toZone } : c)),
  };
}

/** Updates a card's quantity, per deck-organizer's manual-quantity-edit requirement. */
export function setCardQuantity(cards: DeckCard[], cardId: string, quantity: number): DeckCard[] {
  const safeQuantity = Math.max(0, Math.floor(quantity));
  return cards.map((c) => (c.id === cardId ? { ...c, quantity: safeQuantity } : c));
}

/**
 * Updates a card's price, per deck-organizer's manual-price-edit requirement.
 * A negative or NaN value is rejected outright, leaving the deck unchanged,
 * rather than clamped like setCardQuantity does — there's no sensible
 * "closest valid price" to fall back to.
 */
export function setCardPrice(cards: DeckCard[], cardId: string, price: number | undefined): DeckCard[] {
  if (price !== undefined && (Number.isNaN(price) || price < 0)) return cards;
  return cards.map((c) => {
    if (c.id !== cardId) return c;
    const { manualPrice: _previous, ...rest } = c;
    return price === undefined ? { ...rest, pageLowestPrice: undefined } : { ...rest, pageLowestPrice: price, manualPrice: true as const };
  });
}

/**
 * Whether the working copy differs from the last capture (design Decision 8):
 * both compared as multisets of (name, zone, fromSideboard) with summed
 * quantities. Order, enrichment and prices don't count.
 */
export function isDeckDirty(baseline: DeckCard[], cards: DeckCard[]): boolean {
  const tally = (list: DeckCard[]) => {
    const counts = new Map<string, number>();
    for (const c of list) {
      if (c.quantity <= 0) continue;
      const key = `${c.name.trim().toLowerCase()}|${c.zone}|${c.fromSideboard ? 1 : 0}`;
      counts.set(key, (counts.get(key) ?? 0) + c.quantity);
    }
    return counts;
  };
  const a = tally(baseline);
  const b = tally(cards);
  if (a.size !== b.size) return true;
  for (const [key, quantity] of a) if (b.get(key) !== quantity) return true;
  return false;
}

/** Removes a card from the deck entirely, per deck-organizer's explicit-card-removal requirement. */
export function removeCard(cards: DeckCard[], cardId: string): DeckCard[] {
  return cards.filter((c) => c.id !== cardId);
}

/**
 * Stamps a fresh custom order onto a group, per deck-organizer's
 * custom-group-order requirement: every card whose id appears in
 * `orderedCardIds` is given a `customOrder` matching its index there, scoped
 * to `groupingAxis`/`groupKey` so it only takes effect while that exact
 * group is being rendered (see group-sort.ts's sortWithinGroup). Cards not
 * named in `orderedCardIds` are left untouched. Calling this again for the
 * same group overwrites its previous ranks with the new sequence.
 */
export function reorderWithinGroup(
  cards: DeckCard[],
  groupingAxis: GroupingAxis,
  groupKey: string,
  orderedCardIds: string[],
): DeckCard[] {
  const rankById = new Map(orderedCardIds.map((id, index) => [id, index]));
  return cards.map((c) => {
    const rank = rankById.get(c.id);
    if (rank === undefined) return c;
    return { ...c, customOrder: { axis: groupingAxis, groupKey, rank } };
  });
}

/**
 * Clears every card's custom order deck-wide, per deck-organizer's
 * custom-group-order requirement: reverts every group to being sorted by
 * the active sort axis, regardless of which grouping axis or group each
 * card's order was stamped under.
 */
export function clearCustomOrder(cards: DeckCard[]): DeckCard[] {
  return cards.map((c) => {
    if (c.customOrder === undefined) return c;
    const { customOrder: _customOrder, ...rest } = c;
    return rest;
  });
}

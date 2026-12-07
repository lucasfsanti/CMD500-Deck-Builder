import { arrayMove } from "@dnd-kit/sortable";
import { ZONES, type DeckCard, type GroupingAxis, type Zone } from "../deck/types";
import type { NameLanguage } from "../deck/display-name";
import { groupAndSortZone, groupKeyFor, type SortAxis } from "./group-sort";

const ZONE_SET: ReadonlySet<string> = new Set(ZONES);

function isZone(value: unknown): value is Zone {
  return typeof value === "string" && ZONE_SET.has(value);
}

/**
 * Resolves a dnd-kit drag-end event to the zone it was dropped on, per
 * deck-organizer's "drop outside any recognized zone" scenario: returns
 * undefined when there was no valid drop target (dropped outside any
 * droppable, or onto something whose id isn't a recognized zone), so the
 * caller can leave the card in its original zone rather than moving it.
 */
export function resolveDropZone(event: { over: { id: unknown } | null }): Zone | undefined {
  const id = event.over?.id;
  return isZone(id) ? id : undefined;
}

/** Where a card moved into another zone goes in its group there: the group's new order. */
export interface Placement {
  groupingAxis: GroupingAxis;
  groupKey: string;
  orderedCardIds: string[];
}

export type DragOutcome =
  | { kind: "move"; cardId: string; toZone: Zone; place?: Placement }
  | { kind: "reorder"; groupingAxis: GroupingAxis; groupKey: string; orderedCardIds: string[] }
  | { kind: "noop" };

/**
 * Resolves a dnd-kit drag-end event to what it should actually do, per
 * custom-group-order: a drop that lands on a zone id is a plain zone move
 * (unchanged); a drop that lands on another card in a *different* zone is
 * also a plain zone move (append semantics — only a same-zone drag gets a
 * position); a drop on another card in the *same* zone and the *same* group
 * (a card's group is intrinsic, so a different group is a no-op) computes
 * the new id sequence for that group and reorders it.
 */
export function resolveDragOutcome(
  event: { active: { id: unknown }; over: { id: unknown } | null },
  cards: DeckCard[],
  groupingAxis: GroupingAxis,
  sortAxis: SortAxis,
  sortNameLanguage: NameLanguage,
  /** The dragged card is past the middle of the card it is over (below it in List view, right of it in Visual): it goes after that card, not before. */
  insertAfter = false,
): DragOutcome {
  const draggedCardId = event.active.id as string;

  const toZone = resolveDropZone(event);
  if (toZone) return { kind: "move", cardId: draggedCardId, toZone };

  const overId = event.over?.id;
  if (overId === undefined) return { kind: "noop" };

  const dragged = cards.find((c) => c.id === draggedCardId);
  const target = cards.find((c) => c.id === overId);
  if (!dragged || !target || dragged.id === target.id) return { kind: "noop" };

  if (dragged.zone !== target.zone) {
    // Onto a card of its own group in another zone: a move that lands where
    // the gap opened, as a reorder within the group would.
    const place = placementInOtherZone(dragged, target, cards, groupingAxis, sortAxis, sortNameLanguage, insertAfter);
    return { kind: "move", cardId: draggedCardId, toZone: target.zone, ...(place && { place }) };
  }

  const draggedGroupKey = groupKeyFor(dragged, groupingAxis);
  const targetGroupKey = groupKeyFor(target, groupingAxis);
  if (draggedGroupKey !== targetGroupKey) return { kind: "noop" };

  const zoneCards = cards.filter((c) => c.zone === dragged.zone);
  const group = groupAndSortZone(zoneCards, groupingAxis, sortAxis, sortNameLanguage).find(
    (g) => g.type === draggedGroupKey,
  );
  if (!group) return { kind: "noop" };

  const orderedIds = group.cards.map((c) => c.id);
  const oldIndex = orderedIds.indexOf(dragged.id);
  const newIndex = orderedIds.indexOf(target.id);
  if (oldIndex === -1 || newIndex === -1) return { kind: "noop" };

  return {
    kind: "reorder",
    groupingAxis,
    groupKey: draggedGroupKey,
    orderedCardIds: arrayMove(orderedIds, oldIndex, newIndex),
  };
}

/** What dropping the dragged card where the pointer is now would do, for mid-drag feedback. */
export type DropFeedback =
  /**
   * The card would move to this zone (the pointer is on one of its cards).
   * With `gap`, the card is over a card of its own group there: the drop
   * puts it before (or after) that card, and a gap opens there.
   */
  | { kind: "move"; toZone: Zone; gap?: { cardId: string; after: boolean } }
  /** The pointer is on another group of the card's own zone: a drop changes nothing. */
  | { kind: "blocked"; zone: Zone; groupKey: string }
  /** Nothing to add: no target, the zone itself (highlighted by its own drop target), or a reorder in the card's own group (the gap preview shows it). */
  | { kind: "none" };

/**
 * Mid-drag counterpart of `resolveDragOutcome` for the pointer over a card:
 * a card of another zone means a move into that zone; a card of another
 * group in the same zone means no change (group membership comes from the
 * card itself), which the deckbuilder shows instead of leaving the user
 * guessing.
 */
export function dropFeedback(
  dragged: DeckCard | undefined,
  overCard: DeckCard | undefined,
  groupingAxis: GroupingAxis,
  insertAfter = false,
): DropFeedback {
  if (!dragged || !overCard || dragged.id === overCard.id) return { kind: "none" };
  if (dragged.zone !== overCard.zone) {
    const sameGroup = !isSingleCardZone(overCard.zone) && groupKeyFor(dragged, groupingAxis) === groupKeyFor(overCard, groupingAxis);
    return sameGroup
      ? { kind: "move", toZone: overCard.zone, gap: { cardId: overCard.id, after: insertAfter } }
      : { kind: "move", toZone: overCard.zone };
  }
  const groupKey = groupKeyFor(overCard, groupingAxis);
  if (groupKeyFor(dragged, groupingAxis) !== groupKey) return { kind: "blocked", zone: overCard.zone, groupKey };
  return { kind: "none" };
}

/** Comandante and Comandante Parceiro hold one card: nothing to place a card among. */
function isSingleCardZone(zone: Zone): boolean {
  return zone === "comandante" || zone === "comandanteParceiro";
}

/**
 * The order of `target`'s group once `dragged`, from another zone, is put
 * before (or after) `target`; undefined when `dragged` belongs to another
 * group there, or the zone holds a single card.
 */
function placementInOtherZone(
  dragged: DeckCard,
  target: DeckCard,
  cards: DeckCard[],
  groupingAxis: GroupingAxis,
  sortAxis: SortAxis,
  sortNameLanguage: NameLanguage,
  insertAfter: boolean,
): Placement | undefined {
  if (isSingleCardZone(target.zone)) return undefined;
  const groupKey = groupKeyFor(target, groupingAxis);
  if (groupKeyFor(dragged, groupingAxis) !== groupKey) return undefined;
  const group = groupAndSortZone(
    cards.filter((c) => c.zone === target.zone),
    groupingAxis,
    sortAxis,
    sortNameLanguage,
  ).find((g) => g.type === groupKey);
  if (!group) return undefined;
  const orderedCardIds = group.cards.map((c) => c.id);
  const at = orderedCardIds.indexOf(target.id);
  if (at === -1) return undefined;
  orderedCardIds.splice(at + (insertAfter ? 1 : 0), 0, dragged.id);
  return { groupingAxis, groupKey, orderedCardIds };
}

interface RectLike {
  top: number;
  left: number;
  width: number;
  height: number;
}

/**
 * Whether the dragged card is past the middle of the card it is over:
 * below it in a List view column, right of it in the Visual grid. Compares
 * the centers of the dragged card (where it is now) and of the target.
 */
export function isInsertAfter(dragged: RectLike | null | undefined, over: RectLike | null | undefined, horizontal: boolean): boolean {
  if (!dragged || !over) return false;
  return horizontal
    ? dragged.left + dragged.width / 2 > over.left + over.width / 2
    : dragged.top + dragged.height / 2 > over.top + over.height / 2;
}

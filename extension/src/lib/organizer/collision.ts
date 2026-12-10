import { pointerWithin, type CollisionDetection } from "@dnd-kit/core";

/**
 * The droppable a drop lands on: of those under the pointer, the innermost
 * (the smallest), so a card wins over the group and zone around it. Between
 * droppables of the same size, the one lowest on the page: in Stacks view the
 * cards of a column overlap, and the card whose name bar is under the pointer
 * is the last one drawn there (each card covers the one above it).
 */
export const innermostUnderPointer: CollisionDetection = (args) => {
  const hits = pointerWithin(args);
  if (hits.length < 2) return hits;
  const area = (id: string | number) => {
    const rect = args.droppableRects.get(id);
    return rect ? rect.width * rect.height : Infinity;
  };
  const top = (id: string | number) => args.droppableRects.get(id)?.top ?? -Infinity;
  return [...hits].sort((a, b) => {
    const areaA = area(a.id);
    const areaB = area(b.id);
    // Same size within a pixel's rounding: stacked cards.
    if (Math.abs(areaA - areaB) > Math.max(areaA, areaB) * 0.01) return areaA - areaB;
    return top(b.id) - top(a.id);
  });
};

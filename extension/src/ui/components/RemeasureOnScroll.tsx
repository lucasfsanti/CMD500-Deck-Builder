import { useEffect } from "react";
import { useDndContext } from "@dnd-kit/core";

/**
 * Keeps dnd-kit's drop targets in step with the page while a card is being
 * dragged and the page scrolls (mouse wheel, keyboard, touchpad).
 *
 * dnd-kit measures drop targets when a drag starts and re-measures them on
 * scroll events from the scrolling containers it finds by walking up from
 * each node. Inside the deckbuilder's shadow root that walk stops at the
 * shadow root and never reaches the page's own scroll, so a scroll mid-drag
 * left every target where it was before: the highlight, the gap preview and
 * the drop landed on the wrong zone or card. This listens for any scroll
 * during a drag and asks dnd-kit to measure again, once per frame.
 *
 * Render it inside a DndContext.
 */
export function RemeasureOnScroll() {
  const { active, measureDroppableContainers } = useDndContext();
  const dragging = active != null;

  useEffect(() => {
    if (!dragging) return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        // An empty list re-measures every drop target.
        measureDroppableContainers([]);
      });
    };
    // Capture: catches the page's scroll and any scrolling element's.
    window.addEventListener("scroll", onScroll, { capture: true, passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll, { capture: true });
      if (frame) cancelAnimationFrame(frame);
    };
  }, [dragging, measureDroppableContainers]);

  return null;
}

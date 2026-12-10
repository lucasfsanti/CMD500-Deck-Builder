import { useEffect, useState } from "react";

/**
 * The width at which the deckbuilder drops to one column and hides the side
 * column's card preview (panel.css, `@media (max-width: 900px)`).
 */
export const COMPACT_LAYOUT_QUERY = "(max-width: 900px)";

/** Phones (panel.css, `@media (max-width: 640px)`). */
export const PHONE_LAYOUT_QUERY = "(max-width: 640px)";

function matches(query: string): boolean {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(query).matches;
}

/**
 * Whether the deckbuilder is in its one-column layout (a phone, a tablet
 * upright, a narrow window). There the card preview is hidden, so a tap on a
 * card opens its sheet (CardSheet) with the card's image and actions.
 */
export function useCompactLayout(query: string = COMPACT_LAYOUT_QUERY): boolean {
  const [compact, setCompact] = useState(() => matches(query));
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const list = window.matchMedia(query);
    const update = () => setCompact(list.matches);
    update();
    list.addEventListener("change", update);
    return () => list.removeEventListener("change", update);
  }, [query]);
  return compact;
}

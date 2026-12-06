import type { KeyValueStore } from "../lib/scryfall/cache";

export type DeckbuilderView = "deckbuilder" | "original";

export const DECKBUILDER_VIEW_KEY = "deckbuilderView";

/** Global, not per deck (design Decision 4). Defaults to the deckbuilder. */
export async function getDeckbuilderView(store: KeyValueStore): Promise<DeckbuilderView> {
  const stored = await store.get(DECKBUILDER_VIEW_KEY);
  return stored === "original" ? "original" : "deckbuilder";
}

export async function setDeckbuilderView(store: KeyValueStore, view: DeckbuilderView): Promise<void> {
  await store.set(DECKBUILDER_VIEW_KEY, view);
}

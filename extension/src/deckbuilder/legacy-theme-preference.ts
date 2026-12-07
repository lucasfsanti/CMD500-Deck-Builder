import type { KeyValueStore } from "../lib/scryfall/cache";

/**
 * Storage key of the light/dark preference earlier versions saved. The
 * deckbuilder now has a single light theme matching LigaMagic
 * (ligamagic-visual-identity design Decision 7), so the key is dead data.
 */
export const LEGACY_THEME_PREFERENCE_KEY = "c500ThemePreference";

/** Removes the stored theme preference left by earlier versions. Never throws. */
export async function clearLegacyThemePreference(store: KeyValueStore): Promise<void> {
  try {
    await store.remove(LEGACY_THEME_PREFERENCE_KEY);
  } catch {
    // Nothing depends on the key being gone; a failed removal is retried on the next load.
  }
}

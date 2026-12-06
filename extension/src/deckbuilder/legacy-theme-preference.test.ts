import { describe, expect, it } from "vitest";
import { MemoryStore, type KeyValueStore } from "../lib/scryfall/cache";
import { clearLegacyThemePreference, LEGACY_THEME_PREFERENCE_KEY } from "./legacy-theme-preference";

describe("clearLegacyThemePreference (ligamagic-visual-identity)", () => {
  it("removes the theme preference earlier versions stored", async () => {
    const store = new MemoryStore();
    await store.set(LEGACY_THEME_PREFERENCE_KEY, "dark");
    await store.set("unrelated", 1);

    await clearLegacyThemePreference(store);

    expect(await store.get(LEGACY_THEME_PREFERENCE_KEY)).toBeUndefined();
    expect(await store.get("unrelated")).toBe(1);
  });

  it("does not throw when storage fails", async () => {
    const failing: KeyValueStore = {
      get: async () => undefined,
      set: async () => undefined,
      remove: async () => {
        throw new Error("storage unavailable");
      },
    };
    await expect(clearLegacyThemePreference(failing)).resolves.toBeUndefined();
  });
});

/**
 * The demo runs fully offline: its card images and mana symbols are files
 * next to it (extension/demo/cards/ and symbols/, written by
 * scripts/generate-demo-assets.mjs and copied by build-demo.mjs). Paths are
 * relative to the demo's page.
 */

/** Where the demo's mana symbols are. */
export const DEMO_SYMBOL_BASE = "symbols";

/** The demo's copy of a card's image, named after the card. */
export function demoCardImagePath(name: string): string {
  const slug = name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `cards/${slug}.jpg`;
}

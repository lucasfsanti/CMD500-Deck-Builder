import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { isEditableDeckPage } from "./editability";

function load(name: string, transform: (html: string) => string = (html) => html): Document {
  const html = readFileSync(path.join(process.cwd(), "test/fixtures", name), "utf8");
  return new DOMParser().parseFromString(transform(html), "text/html");
}

/** The owner's page with the owner-only edit link removed: what another user sees. */
const withoutEditLink = (html: string) => html.replace(/<a[^>]*view=dks\/editar[^>]*>[\s\S]*?<\/a>/g, "");

describe("isEditableDeckPage", () => {
  it("is true on the owner's deck page, which links the editor for this deck", () => {
    expect(isEditableDeckPage(load("ligamagic-deck-own/deck.html"), "99002")).toBe(true);
  });

  it("is false for another deck id", () => {
    expect(isEditableDeckPage(load("ligamagic-deck-own/deck.html"), "1")).toBe(false);
  });

  it("is false on another user's deck, even though the copy link names the deck id", () => {
    const doc = load("ligamagic-deck-own/deck.html", withoutEditLink);
    expect(doc.querySelector('#deck-header a[href*="copy=99002"]')).not.toBeNull();
    expect(isEditableDeckPage(doc, "99002")).toBe(false);
  });

  it("is false without a deck id, and on a collection page", () => {
    expect(isEditableDeckPage(load("ligamagic-deck-own/deck.html"), undefined)).toBe(false);
    expect(isEditableDeckPage(load("ligamagic-collection.html"), "99002")).toBe(false);
  });

  it("does not match a longer id that merely contains the deck id", () => {
    const doc = new DOMParser().parseFromString(
      '<div id="deck-header"><a href="https://www.ligamagic.com.br/?view=dks/editar&id=990021">Editar Deck</a></div>',
      "text/html",
    );
    expect(isEditableDeckPage(doc, "99002")).toBe(false);
  });
});

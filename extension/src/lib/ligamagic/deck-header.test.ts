import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { readDeckFormat, readDeckMenu, readDeckName } from "./deck-header";
import { formatById } from "../format/formats";

const OWN_DECK = readFileSync(path.join(__dirname, "../../../test/fixtures/ligamagic-deck-own/deck.html"), "utf8");

function page(html: string): Document {
  return new DOMParser().parseFromString(html, "text/html");
}

function formatHtml(id: string, label: string): Document {
  return page(`<div id="deck-header"><div class="format"><a href="https://www.ligamagic.com.br/?view=dks/decks&amp;filtro_formato=${id}">${label}</a></div></div>`);
}

describe("readDeckFormat (ligamagic-native-chrome, all-ligamagic-formats)", () => {
  it("reads the saved format from the deck header's format link", () => {
    expect(readDeckFormat(page(OWN_DECK))).toEqual({ label: "Commander 500", rules: formatById("35") });
  });

  it("maps LigaMagic's Duel Commander 500 to its rules", () => {
    expect(readDeckFormat(formatHtml("31", "Duel Commander 500"))?.rules.legality).toEqual({ kind: "duel500-banlist" });
  });

  it("maps every other LigaMagic format by id (all-ligamagic-formats)", () => {
    expect(readDeckFormat(formatHtml("9", "Commander"))?.rules).toBe(formatById("9"));
    expect(readDeckFormat(formatHtml("15", "Pauper"))?.rules.legality).toEqual({ kind: "scryfall", key: "pauper" });
  });

  it("falls back to the label when the link has no id, and to no checks for an unknown format", () => {
    const byLabel = page(`<div id="deck-header"><div class="format">Modern</div></div>`);
    expect(readDeckFormat(byLabel)?.rules).toBe(formatById("3"));
    const unknown = readDeckFormat(formatHtml("999", "Formato Novo"));
    expect(unknown?.label).toBe("Formato Novo");
    expect(unknown?.rules).toMatchObject({ ligamagicId: undefined, legality: { kind: "none" }, singleton: false });
    expect(unknown?.rules.budgetCap).toBeUndefined();
    expect(unknown?.rules.cardCountCap).toBeUndefined();
  });

  it("returns undefined when the page shows no format (e.g. a collection)", () => {
    expect(readDeckFormat(page("<div></div>"))).toBeUndefined();
  });
});

describe("readDeckName", () => {
  it("reads the deck's name, not the menu's labels", () => {
    expect(readDeckName(page(OWN_DECK))).toBe("[500] Deck de Exemplo");
  });
});

describe("readDeckMenu", () => {
  it("lists every entry of LigaMagic's deck menu in order, with submenus", () => {
    const doc = page(OWN_DECK);
    const entries = readDeckMenu(doc);
    expect(entries.map((e) => e.label)).toEqual([
      "Comprar Deck",
      "Editar Deck",
      "Copiar Deck",
      "Compartilhar Deck",
      "Simular Mão",
      "Comparar Deck",
      "Exportar",
      "Alterar idioma para Português",
      "Excluir Deck",
    ]);
    const exportar = entries.find((e) => e.label === "Exportar");
    expect(exportar?.element).toBeUndefined();
    expect(exportar?.children?.map((c) => c.label)).toEqual(["Arquivo de Texto"]);
  });

  it("points each entry at the page's own element", () => {
    const doc = page(OWN_DECK);
    const buy = readDeckMenu(doc).find((e) => e.label === "Comprar Deck");
    expect(buy?.element?.getAttribute("onclick")).toBe("viewdeck.buy(99002, '');");
    const copy = readDeckMenu(doc).find((e) => e.label === "Copiar Deck");
    expect(copy?.element?.tagName).toBe("A");
  });

  it("is empty on a page without the deck menu", () => {
    expect(readDeckMenu(page("<div></div>"))).toEqual([]);
  });
});

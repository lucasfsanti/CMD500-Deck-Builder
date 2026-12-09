import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { parseDeckPage } from "./deck-page-parser";
import type { CapturedCard } from "../deck/types";

function loadFixture(name: string): Document {
  const filePath = path.join(process.cwd(), "test/fixtures", name);
  const html = readFileSync(filePath, "utf8");
  return new DOMParser().parseFromString(html, "text/html");
}

function byName(cards: CapturedCard[], name: string): CapturedCard | undefined {
  return cards.find((c) => c.name === name);
}

describe("parseDeckPage (tasks 3.1, 3.3)", () => {
  const doc = loadFixture("ligamagic-deck-full.html");
  const result = parseDeckPage(doc);

  it("succeeds and captures cards from the primary (Padrão) tab only", () => {
    expect(result.status).toBe("ok");
  });

  it("covers all five zones", () => {
    if (result.status !== "ok") throw new Error("expected ok");
    const zones = new Set(result.cards.map((c) => c.zone));
    expect(zones).toEqual(new Set(["comandante", "comandanteParceiro", "mainDeck", "sideboard", "maybeboard"]));
  });

  it("assigns the commander to the comandante zone with its English name and lowest price", () => {
    if (result.status !== "ok") throw new Error("expected ok");
    const card = byName(result.cards, "Xyris, the Writhing Storm");
    expect(card).toMatchObject({ zone: "comandante", quantity: 1, pageLowestPrice: 2.34 });
  });

  it("captures a card's mana cost from the page's own mana-symbol markup", () => {
    if (result.status !== "ok") throw new Error("expected ok");
    const card = byName(result.cards, "Xyris, the Writhing Storm");
    expect(card?.pageManaCostSymbols).toEqual(["2", "G", "U", "R"]);
  });

  it("leaves pageManaCostSymbols undefined for a card with no mana-cost markup (e.g. a land)", () => {
    if (result.status !== "ok") throw new Error("expected ok");
    const card = byName(result.cards, "Forest");
    expect(card?.pageManaCostSymbols).toBeUndefined();
  });

  it("assigns the partner commander to comandanteParceiro", () => {
    if (result.status !== "ok") throw new Error("expected ok");
    const card = byName(result.cards, "Vial Smasher the Fierce");
    expect(card?.zone).toBe("comandanteParceiro");
  });

  it("assigns non-commander cards after Comandante Parceiro back to mainDeck", () => {
    if (result.status !== "ok") throw new Error("expected ok");
    const card = byName(result.cards, "Llanowar Elves");
    expect(card).toMatchObject({ zone: "mainDeck", quantity: 1, pageLowestPrice: 0.96 });
  });

  it("assigns a basic land in the Terrenos group to mainDeck with correct quantity", () => {
    if (result.status !== "ok") throw new Error("expected ok");
    const card = byName(result.cards, "Forest");
    expect(card).toMatchObject({ zone: "mainDeck", quantity: 9 });
  });

  it("does not misread the 'N cards total' trailer as a new zone", () => {
    if (result.status !== "ok") throw new Error("expected ok");
    // Every mainDeck-block card captured before Sideboard must still read mainDeck,
    // proven by Forest (the last real card before the trailer) being mainDeck above.
    expect(result.cards.some((c) => c.zone === "mainDeck")).toBe(true);
  });

  it("captures cards under a Sideboard header, subheaders included, into the Sideboard zone", () => {
    if (result.status !== "ok") throw new Error("expected ok");
    expect(byName(result.cards, "Chalice of the Void")).toMatchObject({ zone: "sideboard", pageLowestPrice: 92.25 });
    expect(byName(result.cards, "Ponder")).toMatchObject({ zone: "sideboard" });
  });

  it("keeps LigaMagic's own maybeboard cards out of the Sideboard zone", () => {
    if (result.status !== "ok") throw new Error("expected ok");
    expect(byName(result.cards, "Rhystic Study")?.zone).toBe("maybeboard");
    expect(result.cards.filter((c) => c.zone === "sideboard").map((c) => c.name).sort()).toEqual([
      "Chalice of the Void",
      "Ponder",
    ]);
  });

  it("assigns maybeboard cards to the maybeboard zone", () => {
    if (result.status !== "ok") throw new Error("expected ok");
    const card = byName(result.cards, "Rhystic Study");
    expect(card?.zone).toBe("maybeboard");
  });

  it("does not double-count cards that also appear in a non-Padrão view tab", () => {
    if (result.status !== "ok") throw new Error("expected ok");
    const llanowarEntries = result.cards.filter((c) => c.name === "Llanowar Elves");
    expect(llanowarEntries).toHaveLength(1);
  });

  it("marks a card with no visible price as unresolved rather than R$0 (task 3.3)", () => {
    if (result.status !== "ok") throw new Error("expected ok");
    const card = byName(result.cards, "Some Unpriced Card");
    expect(card?.pageLowestPrice).toBeUndefined();
  });
});

describe("parseDeckPage partner under the Comandante header", () => {
  // As LigaMagic shows it today (seen on a live Duel Commander deck,
  // 2026-12-07): commander and partner together under "Comandante (2)".
  const line = (name: string) =>
    `<div class="deck-line"><div class="deck-box-left"><div class="deck-qty">1</div>` +
    `<div class="deck-card"><a href="/?view=cards/card&card=${encodeURIComponent(name)}">${name}</a></div></div></div>`;
  const doc = new DOMParser().parseFromString(
    `<div id="dk-val-1-1"><div class="pdeck-block">
      <div class="deck-line"><div class="deck-type deck-type-first">Comandante <i>(2)</i></div></div>
      ${line("Ellie, Brick Master")}${line("Ellie, Vengeful Hunter")}
      <div class="deck-line"><div class="deck-type">Criaturas <i>(1)</i></div></div>
      ${line("Llanowar Elves")}
    </div></div>`,
    "text/html",
  );

  it("reads the first card as the commander and the second as the partner", () => {
    const result = parseDeckPage(doc);
    if (result.status !== "ok") throw new Error("expected ok");
    expect(result.cards.map((c) => [c.name, c.zone])).toEqual([
      ["Ellie, Brick Master", "comandante"],
      ["Ellie, Vengeful Hunter", "comandanteParceiro"],
      ["Llanowar Elves", "mainDeck"],
    ]);
  });
});

describe("parseDeckPage artwork capture (task 3.1)", () => {
  it("captures a card's pageImageUrl from its embedded sticky-tooltip image", () => {
    const doc = new DOMParser().parseFromString(
      `
      <div id="dk-val-1-1">
        <div class="pdeck-block">
          <div class="deck-line"><div class="deck-type deck-type-first">Comandante <i>(1)</i></div></div>
          <div class="deck-line">
            <div class="deck-box-left">
              <div class="deck-qty">1</div>
              <div class="deck-card"><a data-lc-id="82777" href="/?view=cards/card&card=Sol+Ring">Anel Solar</a></div>
            </div>
          </div>
        </div>
      </div>
      <div id="sticky_82777_"><img lazy-src="//repositorio.sbrauble.com/arquivos/in/magic/example.jpg"></div>
    `,
      "text/html",
    );

    const result = parseDeckPage(doc);

    expect(result.status).toBe("ok");
    if (result.status !== "ok") return;
    expect(result.cards[0]?.pageImageUrl).toBe(
      "https://repositorio.sbrauble.com/arquivos/in/magic/example.jpg",
    );
  });

  it("leaves pageImageUrl undefined when the page has no matching sticky-tooltip image", () => {
    const doc = loadFixture("ligamagic-deck-full.html");
    const result = parseDeckPage(doc);
    if (result.status !== "ok") throw new Error("expected ok");
    const card = byName(result.cards, "Xyris, the Writhing Storm");
    expect(card?.pageImageUrl).toBeUndefined();
  });
});

describe("parseDeckPage Portuguese name capture", () => {
  it("captures LigaMagic's Portuguese display name alongside the canonical English name", () => {
    const doc = loadFixture("ligamagic-deck-full.html");
    const result = parseDeckPage(doc);
    if (result.status !== "ok") throw new Error("expected ok");
    const card = byName(result.cards, "Xyris, the Writhing Storm");
    expect(card?.pageNamePt).toBe("Xyris, a Tempestade Serpenteante");
  });

  it("reads the Portuguese name from data-lc-name when LigaMagic shows the deck in English", () => {
    const result = parseDeckPage(loadFixture("ligamagic-deck-own/deck.html"));
    if (result.status !== "ok") throw new Error("expected ok");
    expect(byName(result.cards, "Sol Ring")?.pageNamePt).toBe("Anel Solar");
    expect(byName(result.cards, "Yisan, the Wanderer Bard")?.pageNamePt).toBe("Yisan, o Bardo Andarilho");
  });

  it("tells which language the page shows names in (LigaMagic's deck-menu option)", () => {
    const english = parseDeckPage(loadFixture("ligamagic-deck-own/deck.html"));
    expect(english.status === "ok" && english.nameLanguage).toBe("en");
    const portuguese = parseDeckPage(loadFixture("ligamagic-deck-full.html"));
    expect(portuguese.status === "ok" && portuguese.nameLanguage).toBe("pt");
  });

  it("keeps a Portuguese page's accents though data-lc-name drops them (live markup, 2026-12-07)", () => {
    const doc = new DOMParser().parseFromString(
      `
      <div id="dk-val-1-1">
        <div class="pdeck-block">
          <div class="deck-line"><div class="deck-type deck-type-first">Terrenos <i>(1)</i></div></div>
          <div class="deck-line">
            <div class="deck-box-left">
              <div class="deck-qty">97</div>
              <div class="deck-card"><a href="./?view=cards/card&amp;card=Plains" data-lc-name="Planicie">Planície</a></div>
            </div>
          </div>
        </div>
      </div>
    `,
      "text/html",
    );
    const result = parseDeckPage(doc);
    if (result.status !== "ok") throw new Error("expected ok");
    expect(result.nameLanguage).toBe("pt");
    expect(result.cards[0]?.pageNamePt).toBe("Planície");
  });

  it("falls back to the page's own display text for both name and pageNamePt when the href can't be parsed", () => {
    const doc = new DOMParser().parseFromString(
      `
      <div id="dk-val-1-1">
        <div class="pdeck-block">
          <div class="deck-line"><div class="deck-type deck-type-first">Main Deck <i>(1)</i></div></div>
          <div class="deck-line">
            <div class="deck-box-left">
              <div class="deck-qty">1</div>
              <div class="deck-card"><a href="javascript:void(0)">Carta Sem Link</a></div>
            </div>
          </div>
        </div>
      </div>
    `,
      "text/html",
    );

    const result = parseDeckPage(doc);
    expect(result.status).toBe("ok");
    if (result.status !== "ok") return;
    expect(result.cards[0]?.name).toBe("Carta Sem Link");
    expect(result.cards[0]?.pageNamePt).toBe("Carta Sem Link");
  });
});

describe("parseDeckPage on unrecognized markup (task 3.5)", () => {
  it("reports unrecognized-page instead of an empty/partial deck", () => {
    const doc = loadFixture("ligamagic-unrecognized.html");
    const result = parseDeckPage(doc);
    expect(result).toEqual({ status: "unrecognized-page" });
  });
});

describe("parseDeckPage on LigaMagic's deleted or private deck page (live, 2026-12-07)", () => {
  it("reports deck-unavailable, not a layout change", () => {
    const result = parseDeckPage(loadFixture("ligamagic-deck-unavailable.html"));
    expect(result).toEqual({ status: "deck-unavailable" });
  });
});

describe("parseDeckPage on a live Commander deck with a partner and a Companion (2026-12-07)", () => {
  const result = parseDeckPage(loadFixture("ligamagic-deck-companion.html"));
  const cards = result.status === "ok" ? result.cards : [];
  const summary = cards.map((c) => `${c.quantity} ${c.name} [${c.zone}]`);

  it("reads the Sideboard, which LigaMagic puts in a plain div, not a .pdeck-block", () => {
    expect(summary).toContain("1 Lurrus of the Dream-Den [sideboard]");
  });

  it("captures the Companion once, from the Sideboard, not again from its own section", () => {
    expect(cards.filter((c) => c.name === "Lurrus of the Dream-Den")).toHaveLength(1);
  });

  it("reads the pair under 'Comandante (2)' as commander and partner", () => {
    expect(summary.slice(0, 2)).toEqual(["1 Tymna the Weaver [comandante]", "1 Thrasios, Triton Hero [comandanteParceiro]"]);
  });

  it("keeps the whole deck", () => {
    expect(summary).toEqual([
      "1 Tymna the Weaver [comandante]",
      "1 Thrasios, Triton Hero [comandanteParceiro]",
      "1 Sol Ring [mainDeck]",
      "97 Plains [mainDeck]",
      "1 Lurrus of the Dream-Den [sideboard]",
    ]);
    expect(result.status === "ok" && result.nameLanguage).toBe("pt");
    expect(byName(cards, "Plains")?.pageNamePt).toBe("Planície");
  });
});

describe("parseDeckPage on LigaMagic's phone page", () => {
  // On a phone (the Android app's WebView), LigaMagic rewrites every card
  // link to javascript:viewdeck.card(…) with the Portuguese name; the English
  // name is only in the "Visual" tab, as its image's old-href.
  const result = parseDeckPage(loadFixture("ligamagic-deck-mobile.html"));
  if (result.status !== "ok") throw new Error("expected ok");
  const { cards } = result;

  it("reads each card's English name from the Visual tab, keeping the Portuguese one", () => {
    expect(cards.map((c) => [c.name, c.pageNamePt])).toEqual([
      ["Rocco, Cabaretti Caterer", "Rocco, Chef dos Cabaretti"],
      ["Birds of Paradise", "Aves do Paraíso"],
      ["Insidious Fungus", "Insidious Fungus"],
      ["Sol Ring", "Anel Solar"],
      ["Forest", "Floresta"],
      ["Mountain", "Montanha"],
    ]);
    expect(result.nameLanguage).toBe("pt");
  });

  it("keeps quantities, zones, prices and art", () => {
    expect(byName(cards, "Rocco, Cabaretti Caterer")).toMatchObject({ zone: "comandante", quantity: 1, pageLowestPrice: 0.14 });
    expect(byName(cards, "Forest")).toMatchObject({ zone: "mainDeck", quantity: 12, pageLowestPrice: 0 });
    expect(byName(cards, "Mountain")?.quantity).toBe(2);
    expect(byName(cards, "Birds of Paradise")?.pageImageUrl).toMatch(/^https:\/\/repositorio\.sbrauble\.com\//);
  });

  it("falls back to the Portuguese name when the Visual tab is missing", () => {
    const doc = loadFixture("ligamagic-deck-mobile.html");
    doc.querySelector('[id^="dk-val-5-"]')?.remove();
    const bare = parseDeckPage(doc);
    if (bare.status !== "ok") throw new Error("expected ok");
    expect(bare.cards.map((c) => c.name)).toContain("Aves do Paraíso");
  });
});

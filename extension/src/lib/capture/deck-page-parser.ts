import type { CapturedCard, Zone } from "../deck/types";
import { parseBrlPrice } from "./price-parsing";
import { zoneForHeaderLabel } from "./zone-labels";
import { extractPageImageUrl } from "./page-image";
import { extractManaCost } from "./mana-cost";
import type { NameLanguage } from "../deck/display-name";

export type CaptureResult =
  | {
      status: "ok";
      cards: CapturedCard[];
      /**
       * The language the page shows card names in, set by the deck menu's
       * "Alterar idioma" option (a cookie, then a reload). Absent: Portuguese.
       */
      nameLanguage?: NameLanguage;
    }
  | { status: "unrecognized-page" }
  /**
   * LigaMagic's own "Ops! Este Deck não existe, foi excluído ou você não
   * possui acesso para visualizá-lo." page, served at the deck's URL for a
   * deleted or private deck: no deck to read, but no layout change either.
   */
  | { status: "deck-unavailable" };

/**
 * LigaMagic renders the same 100-card deck multiple times on one page — once
 * per view tab (Padrão/type, Cor/color, Custo/CMC, Raridade/rarity, ...).
 * Only the "Padrão" tab (index 1) is the canonical, zone-labeled rendering;
 * the others are just alternate groupings of the same cards and must not be
 * scraped too, or every card would be captured several times over.
 */
function findPrimaryTabContainer(root: ParentNode): Element | undefined {
  return root.querySelector('[id^="dk-val-1-"]') ?? undefined;
}

function extractCardNameFromHref(href: string): string | undefined {
  try {
    const url = new URL(href, "https://www.ligamagic.com.br");
    const name = url.searchParams.get("card");
    return name ? name.trim() : undefined;
  } catch {
    return undefined;
  }
}

/**
 * On a phone, LigaMagic rewrites each card link to
 * `javascript:viewdeck.card(…)`, with the Portuguese name and a `link-mobile`
 * id (live page in the Android app, 2026-12-09); the canonical English link
 * survives only as the `old-href` of the card's image in the "Visual" tab,
 * `img#card_<link-mobile>`. Maps each `link-mobile` id to that English name.
 */
function phoneLinkEnglishNames(root: ParentNode): Map<string, string> {
  const names = new Map<string, string>();
  for (const img of root.querySelectorAll('img[id^="card_"][old-href]')) {
    const name = extractCardNameFromHref(img.getAttribute("old-href") ?? "");
    if (name) names.set(img.id.slice("card_".length), name);
  }
  return names;
}

/** The card's canonical English name: its link, or on a phone page its "Visual" tab twin. */
function extractEnglishName(cardEl: Element, phoneNames: () => Map<string, string>): string | undefined {
  const fromHref = extractCardNameFromHref(cardEl.getAttribute("href") ?? "");
  if (fromHref) return fromHref;
  const ownOldHref = cardEl.getAttribute("old-href");
  if (ownOldHref) {
    const fromOldHref = extractCardNameFromHref(ownOldHref);
    if (fromOldHref) return fromOldHref;
  }
  const linkId = cardEl.getAttribute("link-mobile");
  return linkId ? phoneNames().get(linkId) : undefined;
}

function extractQuantity(qtyElement: Element | null): number {
  const text = qtyElement?.textContent ?? "";
  const match = text.match(/\d+/);
  return match ? Number.parseInt(match[0], 10) : 1;
}

function extractLowestPrice(cardRow: Element): number | undefined {
  const priceElements = cardRow.querySelectorAll(".deck-price font");
  for (const el of priceElements) {
    const style = el.getAttribute("style") ?? "";
    const isHidden = /display\s*:\s*none/.test(style);
    if (!isHidden) {
      return parseBrlPrice(el.textContent ?? "");
    }
  }
  return undefined;
}

let nextCardId = 0;

/** The header of the Companion section, which repeats a Sideboard card. */
const COMPANION_LABEL = "Companheiro";

/** Lower-cased, without diacritics: how `data-lc-name` spells a name. */
function foldAccents(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

/**
 * Parses the "Padrão" tab of a LigaMagic deck page into captured cards, per
 * the deck-page-capture spec: the card's canonical English name (from its
 * href) alongside LigaMagic's own Portuguese display name (its link text),
 * quantity, zone, and lowest displayed price.
 */
export function parseDeckPage(root: ParentNode): CaptureResult {
  const container = findPrimaryTabContainer(root);
  if (!container) {
    return root.querySelector(".alertaErro") ? { status: "deck-unavailable" } : { status: "unrecognized-page" };
  }

  // Each section of the list is a child of the tab: Main Deck's a
  // `.pdeck-block`, but in a Commander deck the Sideboard (and the
  // Companion) a plain `<div>` (live pages, 2026-12-07). So any child
  // holding deck lines is a section (an empty deck: one empty block).
  const blocks = [...container.children].filter(
    (child) => child.classList.contains("pdeck-block") || child.querySelector(":scope > .deck-line"),
  );
  if (blocks.length === 0) return { status: "unrecognized-page" };

  const cards: CapturedCard[] = [];
  // Read once, and only for a phone page (a card link without an English name).
  let phoneNames: Map<string, string> | undefined;
  const lazyPhoneNames = () => (phoneNames ??= phoneLinkEnglishNames(root));
  // A card whose link text isn't its Portuguese name: the page shows English.
  let showsEnglish = false;

  for (const block of blocks) {
    let fallbackZone: Zone = "mainDeck";
    let currentZone: Zone = fallbackZone;
    let isFirstHeader = true;

    for (const line of block.querySelectorAll(":scope > .deck-line")) {
      const headerEl = line.querySelector(":scope > .deck-type");
      if (headerEl) {
        const label = (headerEl.textContent ?? "").replace(/\(\d+\)\s*$/, "").trim();
        // LigaMagic's "Companheiro" section repeats a Sideboard card (its
        // editor's `txt_deck_companion` names one): read from the Sideboard
        // only, so the card isn't captured twice.
        if (isFirstHeader && label === COMPANION_LABEL) break;
        const zone = zoneForHeaderLabel(label);
        if (zone) {
          currentZone = zone;
          // Sideboard and Maybeboard each fully define their block's
          // fallback zone, since everything under them (including their own
          // type subheaders, e.g. "Branco (6)") belongs to that zone. Comandante / Comandante
          // Parceiro do not: they only claim the single header that names
          // them, and the block's next generic subheader (e.g. "Criaturas")
          // falls back to Main Deck, not back to the commander zone.
          if (isFirstHeader && (zone === "maybeboard" || zone === "sideboard")) {
            fallbackZone = zone;
          }
        } else {
          currentZone = fallbackZone;
        }
        isFirstHeader = false;
        continue;
      }

      const cardEl = line.querySelector(":scope > .deck-box-left > .deck-card > a");
      if (!cardEl) continue;

      const englishName = extractEnglishName(cardEl, lazyPhoneNames);
      const pageText = cardEl.textContent?.trim();
      const name = englishName ?? pageText;
      if (!name) continue;
      // LigaMagic's Portuguese name: the link's `data-lc-name`, which the page
      // carries whatever language it shows the deck in (the deck menu's
      // language option can show English text), but stripped of accents
      // ("Planicie" for "Planície"). So the visible text is the Portuguese
      // name whenever it matches `data-lc-name` once accents are set aside,
      // and only a real mismatch means the page shows English. Without
      // `data-lc-name`, the visible text is the Portuguese name whenever the
      // href resolved a canonical English name; when it didn't, `name`
      // already holds `pageText`, so both fields end up equal.
      const lcName = cardEl.getAttribute("data-lc-name")?.trim();
      const textIsPortuguese = !lcName || !pageText || foldAccents(pageText) === foldAccents(lcName);
      if (!textIsPortuguese) showsEnglish = true;
      const pageNamePt = textIsPortuguese ? (englishName ? pageText || lcName : name) : lcName;

      const qtyEl = line.querySelector(":scope > .deck-box-left > .deck-qty");
      const quantity = extractQuantity(qtyEl);
      const pageLowestPrice = extractLowestPrice(line);
      const pageImageUrl = extractPageImageUrl(cardEl);
      const pageManaCostSymbols = extractManaCost(line);

      // LigaMagic lists the partner (Partner, "Partner with", Friends
      // Forever, Background, Doctor's Companion) under the same "Comandante
      // (2)" header as the commander: the first card is the commander, the
      // next one the partner, the editor's `txt_deck_commanderparceiro`.
      const zone: Zone =
        currentZone === "comandante" && cards.some((c) => c.zone === "comandante") ? "comandanteParceiro" : currentZone;

      cards.push({
        id: `capture-${nextCardId++}`,
        name,
        quantity,
        zone,
        pageLowestPrice,
        pageImageUrl,
        pageManaCostSymbols,
        pageNamePt,
      });
    }
  }

  return { status: "ok", cards, nameLanguage: showsEnglish ? "en" : "pt" };
}

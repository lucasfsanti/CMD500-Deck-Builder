# Design

## Context

See proposal.md, "Why". The parts of today's architecture that shape this design:

- The content script (`src/content/content-script.ts`) is a capture-only IIFE bundle. It parses the page with `watchPage` + `parseDeckPage` / `parseCollectionPage` and relays each `CaptureResult` to the service worker (`captureUpdate`). The service worker stores it in `chrome.storage.session` for `tab.html` to read through `use-relayed-capture`.
- `TabRoot` and its hooks (`use-tab-deck`, `use-theme-preference`, `use-name-language-preference`) render the whole UI. `panel.css` is imported as text and injected as a `<style>`. Its theme variables sit on `:root` / `:root[data-theme="light"]`. The UI uses no React portals.
- `use-tab-deck` keeps a working copy and ignores later captures once a local edit happens. Captured card ids come from a per-parse counter (`capture-N`), so only card names are stable across captures.
- The capture parser folds LigaMagic's Sideboard into Maybeboard (`deck-page-parser.ts`, `fallbackZone`) and doesn't record where the card came from.
- Scryfall enrichment goes through the service worker (`backgroundClient`) and works the same from a content script.

What we know about LigaMagic, from a maintainer-provided save of the deck editor page (`?view=dks/editar&id=<id>`) and its network requests on 2026-12-03:

- **Save form.** The editor is one form, `#formNewDeck`, which POSTs to `?view=dks/editar&id=<id>&edt=1` and then redirects to `?view=dks/deck&id=<id>`.
  - It carries a per-page CSRF field, `VALID_SEC_UNIQUE_TOKEN`, rendered into the form.
  - The deck lists are plain fields: `txt_deck_commander` (input), `txt_deck_commanderparceiro` (input), and three `<textarea>`s, `txt_deck`, `txt_side` and `txt_maybe`, in `<quantity> <name>` lines.
  - Other fields LigaMagic Deckbuilder Enhancer doesn't manage: `deck_nome`, `deck_formato`, `deck_privacidade`, `txt_descricao`, `txt_deck_commander_edicao`, companion, oathbreaker and signature spell, `txt_capa_deck` and `txt_card_capa`.
- **Save validation.** `onsubmit` runs `mydecks.saveValidation('list', …)`. That checks the deck name, format, per-list uniqueness and the format's min/max card counts, and posts `opc=validateDeckList` to `/ajax/decks/admin.php`. Errors come back marked per list line. Card names are matched against both English and Portuguese names (`getCardDataFromJSON`). The saved list mixes accent-free Portuguese names and English names.
- **Editor's "@" search.** It isn't a server query. The editor downloads a daily static file of card names (`repositorio.sbrauble.com/arquivos/txt/sistemaDeck_<date>.js`, credentials omitted) and filters it in the browser. The editor also loads `refactored_tcgs_cards_tcg_1_<date>.js`, a ~9 MB map of `{ id, en, pt, im, ed }` with no prices.
- **Site search bar.** In Marketplace mode, the header search bar sends `GET https://www.clubedaliga.com.br/api/cardsearch?tcg=1&maxQuantity=8&maintype=1&query=<text>` with credentials omitted, through LigaMagic's jQuery autocomplete (`minChars: 3`). It gets back JSON with cards and products mixed together, and no prices.
- **Prices.** LigaMagic's card page (`?view=cards/card&card=<name>`) draws its listing prices as image sprites, but its inline `cards_editions` data has each printing's lowest price, edition code and LigaMagic card id as plain numbers, for every id of the card. The advanced search results page (`?view=cards/search&card=<text> searchprod=0`) prints the deck page's own lowest, average and highest prices, one set per card id.
- **Editability.** The owner's deck view page has an "Editar Deck" link to `?view=dks/editar&id=<id>`.
- All of the above was captured on 2026-12-03. See "Recorded from the maintainer captures" below.

## Goals / Non-Goals

**Goals:**
- Reuse every existing UI component and organizer, budget, legality, analytics and export module unchanged. Only the composition root and the data-source hook change.
- Keep LigaMagic-specific knowledge in three small modules: search, price lookup and editor save. Each is tested against recorded fixtures, so LigaMagic site changes stay contained.
- Keep non-deck LigaMagic pages as light as they are today.

**Non-Goals:**
- Reimplementing LigaMagic's save request (token handling, POST body). The save always goes through LigaMagic's own form and button.
- Any LigaMagic request the user didn't trigger by typing a search, adding a card, or clicking save.

## Decisions

### 1. Full-viewport fixed overlay in a shadow root, with the LigaMagic page left intact underneath
The content script appends one host element to `document.documentElement`, styled `position: fixed; inset: 0; z-index: 2147483647`, with an open shadow root. `panel.css` is injected inside the shadow root with `:root` rewritten to `:host` (and `:root[data-theme=…]` to `:host([data-theme=…])`). While the overlay is visible, `overflow: hidden` is set on LigaMagic's `<html>`.

*Alternatives considered:* replacing LigaMagic's deck container. That fights LigaMagic's layout, the reason the 320px panel was dropped, and breaks capture. An iframe of an extension page brings back cross-context messaging.

### 2. Content script stays tiny; the UI is a lazily imported ESM chunk
`content.js` remains a small IIFE: page detection, capture, the view toggle, the "Abrir LigaMagic Deckbuilder Enhancer" button and the save runner. On deck view and collection pages it runs `import(chrome.runtime.getURL("ui.js"))`. `ui.js` is listed in `web_accessible_resources` for the LigaMagic origins with `use_dynamic_url: true`.

*Alternative:* bundling React into `content.js`. It would load on every LigaMagic page, and match patterns can't target query strings like `?view=dks/deck`.

### 3. Capture feeds the UI in-process; relay and toolbar action are deleted
A small in-memory emitter in the content script receives `watchPage` results and replays the latest one to late subscribers. The following are removed: `use-relayed-capture`, `use-source-tab-status`, `lib/relay/*`, `captureUpdate`, `tab.html`, the `tab` build entry, the manifest `action` key and `action.onClicked`. The `icons` key stays, since the store and `chrome://extensions` need it.

### 4. View choice is one global `chrome.storage.local` key
`deckbuilderView: "deckbuilder" | "original"`, defaulting to `"deckbuilder"`. It is read on page load and written by the two toggles. Other open tabs aren't switched live.

### 5. Search uses the same service as LigaMagic's header search bar
`lib/ligamagic/card-search.ts` sends `GET https://www.clubedaliga.com.br/api/cardsearch?tcg=1&maxQuantity=8&maintype=1&query=<text>` from the content script. These are the same parameters LigaMagic's own bar sends in Marketplace mode. `query` is trimmed and lowercased, and `maintype=1` is sent explicitly because the deck page preselects Decks. The request uses `credentials: "omit"` and no added or spoofed headers.

The response is `{ query, suggestions, data, showAll }`. Only `data` entries with `optionFormat === 1` and a `__key` of the form `marketplace:cards:tcg1:<cardId>_<n>` are kept. Products (`optionFormat` 90) are dropped. Art Cards are also dropped: entries whose `sNomeIdiomaSecundario` contains "(Art Card", such as "Sol Ring (Art Card)" and "Sol Ring (Art Card with Signature)". They aren't playable cards and don't resolve on Scryfall. Each kept entry maps to `{ cardId, namePrimary ← sNomeIdiomaPrincipal, nameSecondary ← sNomeIdiomaSecundario }`. `cardId` is the number taken from `__key`, and `nameSecondary` is the English name. A body that isn't JSON, or has no `data` array, is `unrecognized`.

Because the content script runs on LigaMagic's origin, the request carries the same origin as LigaMagic's own bar. The captured request shows that the endpoint admits that origin, so no host permission is expected. If the content-script request is refused anyway, `clubedaliga.com.br` is added to `host_permissions` and the request moves to the service worker, with the same parameters.

*Alternatives considered:*
- The editor's static name file: no per-query requests, but it is a 2.6 MB download and only exists on the editor page.
- The Scryfall autocomplete: English only. The maintainer chose LigaMagic's own search.

### 6. Pacing lives in one hook, mirroring LigaMagic's own bar
`useCardSearch` waits for at least 3 characters and a 250 ms pause (LigaMagic's own `minChars`/`deferRequestBy`). It keeps one `AbortController` per page, aborting the previous request, and a `Map<normalizedQuery, results>` cache for the page's lifetime. After a `challenge` or `error` it enters a `blocked` state and sends nothing until the user types again after choosing "Ver página original". There is no retry anywhere.

### 7. Added card's price: the lowest valid edition price on the card's LigaMagic page
Rule, as decided by the maintainer: an added card's price is the lowest LigaMagic price across every edition and every LigaMagic variant of that card. Art Cards and printings from invalid editions, such as World Championship Decks (WCD), are excluded.

**Lookup.** `lib/ligamagic/card-price.ts` sends one same-origin GET, with `credentials: "same-origin"`, to the card's page, `/?view=cards/card&card=<English name>&tipo=1`. It reads two inline JSON literals from the HTML, `var cards_editions = […]` and `var cards_stock = […]`. It never runs the page's scripts and never reads the rendered price blocks.

That one page already groups every LigaMagic card id of the card:
- the base id and its numbered or named variants (Sol Ring: 21 ids; Brainstorm: "(#582)", "(#723)", "(#7013)"…);
- renamed reprints: Winota's page holds Bartz Klauser (FCA #19), and Brainstorm's holds Endwalker (FCA #28).

It leaves out Art Cards and different cards that share a face name, such as "Harmonized Trio // Brainstorm". So no name matching and no Scryfall flavor-name request are needed.

0. **Basic lands are never looked up.** budget-tracking already excludes Plains, Island, Swamp, Mountain, Forest and Wastes, so an added basic land sends no request. This also avoids LigaMagic's different page for the five basic land types (see "Card page size").
1. **Identity.** The page's `<title>` is "<Portuguese name> / <English name> | …". The English name must equal the requested name after normalization. Otherwise, or if either literal is missing or doesn't parse, the result is `unrecognized`.
2. **Editions.** Each `cards_editions` entry is one printing: `{ id, idcard, name, code, num, price, … }`. An edition `id` can be shared by several `idcard`s (Brainstorm's `sldex16` 480848 holds #7013, #7016 and #7019), so a printing is the pair (`id`, `num`).
3. **Exclusions.** A printing is skipped when:
   - its `code` is on the invalid-edition list, one constant in the module. Every code was confirmed on a LigaMagic card page:

     | Code | Edition | Why it isn't valid |
     |---|---|---|
     | `ced`, `cedi` | Collector's Edition, International Collectors' Edition | square corners, gold back |
     | `wcd` | World Championship Decks | gold border |
     | `ptd` | Pro Tour Decks (1996 Pro Tour Collector Set) | gold border |
     | `30a`, `rf30a` | 30th Anniversary Edition and its Retro Frame | not tournament legal |
     | `med`, `me2`, `me3`, `me4`, `vma`, `tpr` | MTGO Masters Edition I–IV, Vintage Masters, Tempest Remastered | MTGO only; LigaMagic shows stale `p` values for some |

     The list is extended when a new non-tournament printing shows up;
   - it has no listing: no `cards_stock` entry with its `idEdicao` and either its `num` or an empty `num`. This drops stale summaries such as Brainstorm's `me2` at 2,90 and `plist` at 29,95, both with average 0,00 and no listing;
   - a `p` is 0 or missing.
4. **Price.** The minimum `p` over every remaining printing and every extras entry: normal, foil, etched and the rest. `price` is either an object keyed by extras id or an array, with empty arrays for extras that have no offers; both forms are read, and each value is `{ p, m, g }` as decimal strings. The result goes into `pageLowestPrice`. With nothing left, the price is unknown.

`p` is a lowest-price summary LigaMagic computes per printing; it isn't always the cheapest live listing, and it occasionally differs from the search results page's `.price-min` for the same id (3 of 21 Sol Ring ids). The maintainer accepted this for the per-edition codes, which are the only way to exclude an invalid printing that sits inside the base id. Brainstorm's WCD printing does: edition 440839 #20000112 is under the base id 4214.

**Relation to the deck page's price.** The deck page shows only the base id's minimum: 6,84 for Sol Ring, which happens to be the overall minimum too. An added card can therefore show a lower price than LigaMagic's deck page would show for it. Cards captured from the deck page keep the deck page's price, which follows LigaMagic's rule, not this one. The maintainer chose this to avoid a lookup per deck card, accepting that a deck's budget mixes the two rules. After a save, an added card is recaptured from the deck page and takes LigaMagic's price, which can differ from the price shown on add.

**Whose session.** The request is the browser's own same-origin request, so it carries whatever LigaMagic session that browser has. That is the session of whoever is using the extension, or none if they are logged out. The extension never holds, chooses or sends a session itself. When someone is logged in, the page's header contains their name, nick and user id. The extension reads only the two literals and the `<title>`, parses them in memory, and never stores or logs the response. A logged-out browser gets the same data (all fixtures were fetched logged out).

**Caching and failures.** Lookups are cached by normalized English name for the page's lifetime and share the search hook's `blocked` state. Responses are classified like this:
- Non-2xx, or a redirect to a challenge → `challenge` or `error`.
- A page without both literals, or a card page for a different name → `unrecognized`, and the price is unknown.
- Nothing left after the exclusions → price unknown.

**Worked example: Brainstorm** (fixture `extension/test/fixtures/ligamagic-card/brainstorm.html`, 49 printings).

| Printing | Lowest `p` | Counted? |
|---|---|---|
| Star Trek Commander (trc #434) | 7,54 | yes, **minimum** |
| Reality Fracture Commander (frc #39) | 7,95 | yes |
| Endwalker, FINAL FANTASY Commander (fca #28, id 77966) | 11,34 | yes |
| MTGO Masters Edition II (me2 #42) | 2,90 | no, MTGO code and no listing |
| The List (plist #47) | 29,95 | no, no listing |
| World Championship Decks (wcd, base id and id 58043) | 14,99 / 14,41 | no, invalid edition |

The price is **R$ 7,54**, the same as the results page's `.price-min` for the base id. Without the listing check it would have been 2,90.

**Worked example: Winota, Joiner of Forces** (fixture `extension/test/fixtures/ligamagic-card/winota.html`).

| Printing (`idcard`) | Lowest `p` (extras) | Counted? |
|---|---|---|
| FCA #19, Bartz Klauser (78017) | 29,78 (normal) | yes, **minimum** |
| IKO #216 (56555) | 34,00 (normal) | yes |
| CIKO #349 (56555) | 101,75 | yes |
| SLD #2768 (83186) | 119,00 (normal) | yes |

The price is **R$ 29,78**, Bartz Klauser's.

**Worked example: Lightning Bolt** (fixture `extension/test/fixtures/ligamagic-card/lightning-bolt.html`, a 16-printing subset of the 69 on the page).

| Printing | Lowest `p` | Counted? |
|---|---|---|
| Magic 2011 (m11 #149), Fourth Edition (4e #189) | 8,00 | yes, **minimum** |
| Foundations Commander (fdc #163) | 8,07 | yes |
| Summer Magic "Edgar" (summer #161) | 15,75 | no, no listing |
| Pro Tour Decks (ptd, base id and ids 65677, 65713, 65780) | 36,00 to 59,51 | no, invalid edition |
| Limited Edition Alpha (al #145) | 82,80 | no, no listing |
| 30th Anniversary (30a, rf30a) | 84,79 / 143,88 | no, invalid edition |
| International Collectors' / Collector's Edition (cedi, ced) | 399,99 / 456,99 | no, invalid edition |

The price is **R$ 8,00**. The cheapest listings of both 8,00 printings are sprite-only; `p` is the only readable source.

**Worked example: Force of Will** (fixture `extension/test/fixtures/ligamagic-card/force-of-will.html`, 17 printings). Its search also returns the card page.

| Printing (`idcard`) | Lowest `p` | Counted? |
|---|---|---|
| WCD #20040500 (55180) | 89,90 | no, invalid edition |
| WCD #20040499 (55179) | 102,96 | no, invalid edition |
| WCD #19970 (base id 3965) | 120,00 | no, invalid edition |
| Alliances (ai #42) | 326,60 | yes, **minimum** |
| Eternal Masters (ema #49) | 357,10 | yes |
| Double Masters (2xm #51) | 380,00 | yes |
| MTGO Masters Edition (med), Vintage Masters (vma) | none | no, MTGO code, no price and no listing |

The price is **R$ 326,60**. Without the exclusion it would have been 89,90, and a per-id minimum would have given 120,00 for the base id, from its WCD printing.

*Alternatives considered:*
- LigaMagic's search results page (`?view=cards/search&card=<name> searchprod=0`). It prints the deck page's own numbers, but only one minimum per card id, so an invalid printing inside the base id can't be excluded. It also needs name matching and a Scryfall flavor-name request to find renamed reprints and reject different cards, and for a name that matches a single card it returns the card page anyway. A hybrid of the two was adopted briefly and replaced by this decision.
- Reading the card page's listing prices (`cards_stock`). Most are drawn as image sprites (`precoCss`), and LigaMagic has no function that turns them into numbers. Reading them would need our own decoder, which the maintainer ruled out. The listings are used only to check that a printing has any.
- Waiting for the price to appear after saving. That's what happens anyway for the saved deck, but the maintainer wants the price on add, under the rule above.

### 8. Working copy, baseline and unsaved changes
`use-tab-deck` becomes `use-deck` with a `baseline` (the last capture) and `cards` (the working copy).
- **Dirty check:** `isDirty` compares the two as multisets of `(name, zone, quantity, fromSideboard)`, ignoring order, enrichment and manual prices.
- **Adding:** `addCard(searchResult, zone)` inserts a `DeckCard` through the existing organizer rules (`moveCard`-style validation for commander capacity, singleton normalization). Its price starts unknown and is then filled by Decision 7. Enrichment uses the result's English name when the search provides one.
- **Leaving the page:** `beforeunload` is registered while `isDirty && !saving`.

### 9. Save: hand-off through the tab's own `sessionStorage`, executed by LigaMagic's form
1. **Start on the deck page.** "Salvar no LigaMagic" builds the lists:
   - The commander and partner names.
   - `txt_deck`, from Main Deck.
   - `txt_side`, from Maybeboard cards with `fromSideboard`.
   - `txt_maybe`, from the other Maybeboard cards.

   Lines use the same `<qty> <name>` generator as the LigaMagic-import export, with each card's canonical English name, or the search result's name for cards without one. It then writes `ligamagic-deckbuilder-enhancer:pendingSave:<deckId>` to `window.sessionStorage` as `{ createdAt, status: "pending", lists, workingCopy, manualPrices }`. `sessionStorage` is per tab and survives same-origin navigation, so "same tab" needs no tab id. Finally it navigates to `?view=dks/editar&id=<deckId>`.
2. **Run on the editor page.** The content script recognizes the new page kind `editor`. If there is a pending save for that id that is younger than 2 minutes, it shows a "Salvando no LigaMagic…" overlay and waits for `#formNewDeck`. It then sets the five list fields, clearing `txt_deck_commander_edicao` only if the commander name changed, and dispatches `input`/`change`. It sets `status: "submitted"` and calls `form.requestSubmit(form.querySelector('[name="btCadDeck"]'))`, so LigaMagic's own `onsubmit` validation and request run. A stale entry is deleted untouched.
3. **On success.** The redirect lands on the deck page. With `status: "submitted"` present, the deckbuilder takes the fresh capture as both baseline and working copy, reapplies `manualPrices` by name, deletes the entry, and shows "Deck salvo no LigaMagic".
4. **On rejection.** If the editor page is still there 8 s after submitting, or a LigaMagic validation popup appears, the overlay is removed so LigaMagic's own messages and line markers are visible. A floating "Voltar ao LigaMagic Deckbuilder Enhancer" button is shown. It sets `status: "restore"` and navigates back. The deck page then restores `workingCopy` as the working copy, still dirty.

*Alternatives considered:*
- POSTing the form body directly. That needs the CSRF token and every unmanaged field reproduced, and it skips LigaMagic's validation.
- Doing the save in a hidden iframe or background tab. The user couldn't see LigaMagic's errors, and it looks more like automation than the user's own save.

### 10. Editability detection
The deck view page is editable when it contains LigaMagic's own link to `?view=dks/editar&id=<deckId>`. The selector is `#deck-header a[href*="view=dks/editar"][href*="id=<deckId>"]`. It must match `dks/editar` because the same menu also has the copy link `dks/novo&copy=<deckId>`. Search and save are shown only when it matches.

### 11. Terminology-only spec deltas
Five specs say "full-tab view". They get MODIFIED deltas that only swap in "deckbuilder view".

## Risks / Trade-offs

- [LigaMagic changes the editor form, the search service or the card page's inline data] → Each lives in its own module, tested against recorded fixtures. Search and price degrade to "busca indisponível" or an unknown price. Save stops and leaves LigaMagic's editor visible rather than guessing.
- [Saving overwrites a change made on LigaMagic after the deck was captured, for example in another tab] → The same thing happens when a user saves an outdated LigaMagic editor. Release notes say so. Detecting it would need a fresh capture before saving, which is a possible follow-up.
- [Saving changes quantities LigaMagic had, such as 2 copies of a non-basic in the maybeboard] → The save writes what the deckbuilder shows, which already applies the singleton rule on capture. It is called out in release notes. A follow-up could keep original Maybeboard quantities.
- [LigaMagic's format rules (min/max card counts) reject an in-progress deck] → That's LigaMagic's own validation and is surfaced as-is, with the work restored through "Voltar ao LigaMagic Deckbuilder Enhancer".
- [The search endpoint is on a different origin (`clubedaliga.com.br`) and its CORS policy may not admit extension content-script requests] → The service-worker fallback in Decision 5. Settled in task 6.1 before any UI work depends on it.
- [jQuery plugins on the editor (mentionsInput) keep state outside the textarea] → The POST body is built from the field values, which is what the form submits. The maintainer's capture shows the plain textarea values in the body. This is verified in task 8.3 against the real site.
- [dnd-kit pointer handling inside a shadow root] → The drag verify scripts run against the in-page build before the old tab code is deleted.
- [`web_accessible_resources` fingerprinting] → `use_dynamic_url: true`. Only the UI chunk is exposed.

## Migration Plan

1. Build the in-page root and UI chunk alongside the tab view, and verify parity with the existing verify scripts run in-page.
2. Delete the tab view, relay and toolbar action.
3. Add Sideboard origin to capture, plus unsaved tracking and save. Save doesn't depend on search.
4. Add search and price lookup.
5. Ship as a minor version with PT-BR release notes covering: the new single-tab flow, save overwriting LigaMagic's lists, and singleton normalization on save. Rollback means reinstalling the previous build. The only stored data are the `deckbuilderView` key and transient `sessionStorage` entries, which the old version ignores.

## Recorded from the maintainer captures

These are the facts behind Decisions 5, 7 and 10. All were captured on 2026-12-03:
- A saved card page for Sol Ring: `extension/test/fixtures/ligamagic-card/sol-ring.html`.
- The maintainer's own deck view page: `extension/test/fixtures/ligamagic-deck-own/deck.html`.
- Two DevTools network captures, one of the header-bar search and one of the advanced search results page: `extension/test/fixtures/ligamagic-search/`.
- Logged-out fetches from the built-in browser: the Brainstorm and Winota card pages (`extension/test/fixtures/ligamagic-card/brainstorm.html`, `winota.html`), the Brainstorm results list (`extension/test/fixtures/ligamagic-search/cards-search-brainstorm-logged-out.html`), and a same-moment Sol Ring comparison of the results list and the card page.

**Search: header-bar autocomplete (network capture).** Fixture: `extension/test/fixtures/ligamagic-search/cardsearch-anel-solar.json`, with image hashes shortened.
- Request: `GET https://www.clubedaliga.com.br/api/cardsearch?tcg=1&maxQuantity=8&maintype=1&query=anel+solar`, `credentials: "omit"`, `Accept: text/plain, */*`, sent from the `https://www.ligamagic.com.br/` page. Both the card page and the deck page set the bar up with `loadAutoCompleteSearch('marketplace')`, which uses this URL with no `category`. The deck page preselects `maintype=3` (Decks) in `#maintype`, so the extension sends `maintype=1` explicitly. `query` is trimmed and lowercased.
- The request works from the LigaMagic page with `credentials: "omit"`, so the endpoint admits the LigaMagic origin. A content-script `fetch` has the page's origin, so the service-worker fallback in Decision 5 is not expected to be needed. Task 6.1 still confirms this once on the unpacked build.
- Response: `{ query, suggestions: string[], data: [...], showAll }`. Each `data` entry is `{ id, __key, optionFormat, sNomeIdiomaPrincipal, sNomeIdiomaSecundario, sPathImage }`.
  - `id` is only the position.
  - `__key` is `marketplace:cards:tcg1:<cardId>_<n>` for cards and `marketplace:products:tcg1:<prodId>` for products.
  - `optionFormat` is `1` for cards and `90` for products.
  - There is no edition code, so Decision 5 maps no `editionCode`.
- Results mix products into the list (2 of 5 here) and include Art Cards. Cards are kept by `optionFormat === 1` and a `:cards:` key, which leaves at most 8 results before any further filtering.
- `<cardId>` (16117 for Sol Ring) is LigaMagic's card id. It is the same id as `idcard` on the card page and `#fav_<id>` on the search results page.
- Pacing: the config used by `Autocomplete.init` has `minChars: 3` and `deferRequestBy: 200`. The 250 ms in Decision 6 comes from the older `initClassic` config. Either value is close enough, so Decision 6 keeps 250 ms.

**Search: advanced search results page (network capture; not used by Decision 7).** Fixture: `extension/test/fixtures/ligamagic-search/cards-search-anel-solar.html`, reduced, with the logged-in header removed.
- Request: same-origin `GET /?view=cards/search&card=<query>+searchprod%3D0&tipo=1`. `searchprod=0` limits results to cards. It is a full page (header, menus and footer) of roughly 200 KB for 17 results. The response for a logged-in user includes their name, user id and a form token, so it is parsed and never stored.
- Each result is a `.mtg-single` containing:
  - `#fav_<cardId>`, the card id.
  - `.mtg-name a`, the Portuguese name.
  - `.mtg-name-aux a`, the English name.
  - A `card=` link parameter, the English name as LigaMagic keys it.
  - `.mtg-prices .price-min/.price-avg/.price-max` as server-rendered text.
- Sol Ring's 6,84 / 72,69 / 7.999,00 are exactly the deck page's `pdeck_preco_2/3/4` for that card. Unlike the card page, this page gives the deck page's numbers directly, with no obfuscation.
- Results also include numbered variants such as "Sol Ring (#249)", which are separate LigaMagic card entries, and entries with no offers, shown as "R$ 0,00". The total is `mcards.setTotalReg(17)`. Paging past one page was not captured.

**Card page price (Decision 7).** Fixtures: `extension/test/fixtures/ligamagic-card/sol-ring.html`, `brainstorm.html` and `winota.html`.
- The price blocks on the rendered page, `#container-show-price` and the store list, are built client-side by `mpcard.init(param, cards_editions, cards_stock, cards_stores)`. In the HTML the server sends, they are empty containers. The data is in an inline `<script>` as JSON literals.
- `var cards_stock = [...]` holds one entry per listing, sorted from cheapest to most expensive, each with its `idEdicao` and `num` (empty on some listings). Only some listings expose `precoFinal` as text: 291 of 1,649 for Sol Ring. The rest carry only `precoCss`, a list of class names. LigaMagic's script turns each class into a `div` showing a slice of a digit image (`…/imgnum/files/img/<dated name>.jpg`) by `background-position`. No LigaMagic function produces the number, and the extension does not read these prices. For Winota the eight cheapest listings, including the 29,78 one, are sprite-only; the first readable one is 31,50.
- `var cards_editions = [...]` holds one entry per printing: `{ id, idkey, idcard, name, code, num, rarid, price, … }`. The same edition `id` can appear under several `idcard`s, told apart by `num`. `price` is either an object keyed by extras id (`"0"` normal, `"2"` foil, `"3"`, `"31"` etched, …) or an array, with `[]` for extras without offers. Each value is `{ p, m, g }` as decimal strings, with `p` the lowest price.
- Some printings carry a `p` but have no listing and an average of 0,00: Brainstorm's `me2` (2,90) and `plist` (29,95). Decision 7 skips printings without a listing.
- Invalid printings can sit inside the base id: Brainstorm's WCD edition 440839 is under the base id 4214 (#20000112) as well as under its own id 58043 (#20040808).
- `p` against the results list, both fetched at the same moment for Sol Ring: the per-`idcard` minimum `p` matched the list's `.price-min` for 18 of 21 ids, including the base id's 6,84 (edition Commander 2015). The other three were higher on the card page: "(#912)" 32,00 vs 30,45, "(#266)" 134,90 vs 79,90, "(Human)" 3.949,90 vs 3.920,30. The card page has no entry for Art Cards or for ids with no offers. The maintainer accepted the gap; see Decision 7. For Brainstorm and Winota the card page's minimum equals the list's (7,54 and 29,78).
- An earlier reading here said the lowest `p` for Sol Ring was 6,90. That was wrong: it skipped editions whose `price` is an array.

**Deck page edit link (Decision 10).**
- The owner's deck page has `#deck-header .menu-opcoes` containing `<a href="https://www.ligamagic.com.br/?view=dks/editar&id=<deckId>">Editar Deck</a>`, plus an owner-only "Excluir Deck" entry.
- The same menu also has the copy link `?view=dks/novo&tipo=2&copy=<deckId>`, so the selector must match `view=dks/editar`, not just the deck id. Selector: `#deck-header a[href*="view=dks/editar"][href*="id=<deckId>"]`.
- The deck id is also in the menu id `menu_<deckId>`, in the list container `dk-val-<n>-<deckId>`, and in the price font classes `pdeck_preco_<n>_<deckId>`.
- Not yet captured: another user's deck page, to confirm that the edit link is absent there.

## Open Questions

- **Invalid-edition codes: settled.** The codes in Decision 7 were each seen on a LigaMagic card page: Lightning Bolt (`ced`, `cedi`, `ptd`, `30a`, `rf30a`, `med`), Force of Will (`wcd`), Brainstorm (`me2`), Mana Drain (`me3`), Sol Ring and Swords to Plowshares (`me4`), Ancestral Recall (`vma`) and Wasteland (`tpr`). Not seen in any capture, and not on the list: playtest cards, oversized cards and other non-tournament products. They are added if a card page shows them.
- **Card page size: settled.** Fetched logged out on 2026-12-03:
  - Non-basic cards come back whole in one response. The largest seen were Sol Ring (116 printings, 1,649 listings), Command Tower (114) and Arcane Signet (91). No paging or "load more" request is involved in `cards_editions`/`cards_stock`.
  - The five basic land types (Island, Plains, Swamp…) use a different page: title "<Portuguese name> | LigaMagic", no `cards_editions` or `cards_stock`, and a ~455 KB `var cardsjson = [...]` with one entry per printing (936 for Island, 907 for Swamp) rendered by `edc.init(cardsjson)` with a "load more" button. Decision 7 would read it as `unrecognized`; it never requests it, because basic lands are skipped.
  - Wastes and the snow-covered basics use the normal card page (14 printings each).
- **Another user's deck page.** A capture without the edit link would confirm the Decision 10 negative case. Optional: the editability tests can build that case by removing the link from the own-deck fixture.

# Tasks

## 1. In-page host and lazy UI chunk

- [x] 1.1 Add a `ui` ESM entry to `extension/scripts/build.mjs` alongside the IIFE `background`/`content` entries, and list `ui.js` in `manifest.json` `web_accessible_resources` for the two LigaMagic origins with `use_dynamic_url: true`. Verify: `npm run build` emits `dist/ui.js` and the built manifest has the entry.
- [x] 1.2 Create the shadow-root host (`src/content/deckbuilder-host.ts`) per design Decision 1: a fixed full-viewport element with an open shadow root, `panel.css` rewritten from `:root` to `:host`, and `overflow: hidden` on `<html>` only while visible. Verify with a jsdom test: show/hide toggles the host and the overflow style, and the injected CSS has no `:root` selector.
- [x] 1.3 Add the in-memory capture emitter that `watchPage` publishes to, replacing `relayCapture`, and replay the latest result to late subscribers. Verify with a unit test: a subscriber added after the first capture still receives it.
- [x] 1.4 Lazily `import(chrome.runtime.getURL("ui.js"))` only on deck view and collection pages, and only when the deckbuilder is to be shown. Verify: a unit test with a mocked import shows other pages never import it, and an updated `scripts/verify-load.mjs` finds the deckbuilder inside the shadow root of a fixture page.

## 2. Move the deckbuilder root in-page

- [x] 2.1 Turn `TabRoot` into `DeckbuilderRoot`, mounted by `ui.js`. Rename `use-tab-deck` to `use-deck` and have it read from the capture emitter. Port `TabRoot.test.tsx`, `use-tab-deck.test.ts` and `charts-update-on-move.test.ts`. Verify: `npm test` passes.
- [x] 2.2 Set the theme's `data-theme` on the shadow host instead of the document root. Verify: the updated `use-theme-preference.test.ts` passes, and the jsdom test from 1.2 shows light and dark variables applying inside the shadow root.
- [x] 2.3 Stop key events from deckbuilder inputs from propagating out of the shadow root. Verify with a unit test: a `keydown` in an organizer input doesn't reach a `document` listener.
- [x] 2.4 Port `scripts/verify-drag.mjs`, `verify-zone-collapse.mjs`, `verify-header-and-gap-preview.mjs`, `verify-mana-cost-and-filter.mjs`, `verify-legality.mjs` and `verify-export.mjs` to drive the in-page build on a fixture page through the shadow root. Verify: each script passes, which confirms drag and hover preview work inside the shadow DOM.
  Done (2026-12-03): the scripts share `scripts/lib/fixture-harness.mjs`, which serves LigaMagic pages from fixtures and a generated sample deck, and runs the unpacked build in the installed Microsoft Edge (branded Chrome ignores `--load-extension`; Playwright's Chromium build fails to start on the maintainer's machine with a Windows side-by-side error). `verify-load.mjs` also reads both themes' variables on the shadow host (task 2.2), since jsdom applies no shadow-root styles. All nine scripts pass.

## 3. View switching; remove the tab view and toolbar action

- [x] 3.1 Add the global `deckbuilderView` preference (default `"deckbuilder"`), the "Ver página original" header control and the floating "Abrir LigaMagic Deckbuilder Enhancer" button. Verify with unit tests: the default applies when the key is absent, the choice persists on toggle, and switching back keeps a prior unsaved edit.
- [x] 3.2 Remove the manifest `action` key, `handleActionClicked` and its listener, keeping `icons`. Update `service-worker.test.ts`. Verify: the tests pass and the built manifest has no `action`.
- [x] 3.3 Delete `public/tab.html`, `src/tab/tab-entry.tsx`, `use-relayed-capture*`, `use-source-tab-status*`, `src/lib/relay/*`, the `captureUpdate` message and its handler, the `tab` build entry and `scripts/verify-tab-view*.mjs`. Add `scripts/verify-in-page-lifecycle.mjs`: two fixture deck pages in two tabs each show only their own cards. Verify: `npm run typecheck`, `npm test`, `npm run build` and the new script pass, and `grep -rn "tab.html\|captureUpdate\|sourceTabId\|onClicked" extension/src extension/scripts` returns nothing.
- [x] 3.4 Update `README.md` and `extension/README.md`: the deckbuilder appears over the deck page, the "Ver página original" toggle, and no toolbar click. Rebuild the demo with `npm run build:demo`, adjusting `src/demo/` if it used tab-only hooks. Verify: grepping both READMEs for "própria aba", "nova aba" and "ícone" finds no stale description, and the demo build succeeds.

## 4. Capture: Sideboard origin

- [x] 4.1 Add `fromSideboard` to `CapturedCard` and `DeckCard`, set by `deck-page-parser.ts` for cards under a Sideboard header, and carry it through organizer moves. Extend `test/fixtures/ligamagic-deck-full.html` with both Sideboard and Maybe headers. Verify: the parser tests cover the "Sideboard origin is recorded" scenario.

## 5. LigaMagic fixtures

- [x] 5.1 From the maintainer's saved editor page (2026-12-03), create a sanitized `extension/test/fixtures/ligamagic-editor/editar.html` that keeps `#formNewDeck` and its fields and drops third-party scripts. Replace `VALID_SEC_UNIQUE_TOKEN` with a dummy value and the user's deck name and lists with neutral sample data. Verify: `grep -riE "[0-9a-f]{32}" extension/test/fixtures/ligamagic-editor` matches only the dummy token.
- [x] 5.2 Ask the maintainer for three DevTools captures, with cookies, tokens and session headers stripped, and save them sanitized as fixtures:
  - LigaMagic's header search bar in Marketplace mode while typing "Anel Sol": the request URL and parameters, and the response body.
  - The HTML of a LigaMagic card page that shows a lowest price.
  - The HTML of the maintainer's own deck view page, showing the edit link.

  Record the endpoint parameter, response envelope, price selector and edit-link selector in `design.md` and close its Open Question. Verify: the fixtures exist, and the grep from 5.1 finds no token or personal data.

  Progress (2026-12-03):
  - [x] Card page: `extension/test/fixtures/ligamagic-card/sol-ring.html`. The price is client-rendered from inline `cards_stock`/`cards_editions`. Listing prices are mostly image sprites and are not read; `cards_editions` has each printing's lowest price as text. Recorded in `design.md`; Decision 7 reads `cards_editions`, using `cards_stock` only to check that a printing has a listing.
  - [x] Own deck page: `extension/test/fixtures/ligamagic-deck-own/deck.html`. Edit-link selector recorded in `design.md`.
  - [x] Search bar network capture: `extension/test/fixtures/ligamagic-search/cardsearch-anel-solar.json`. Also captured the advanced search results page, `cards-search-anel-solar.html`, which carries the deck page's own prices. Both are recorded in `design.md`, which adopts it as the price source in Decision 7, confirmed by the maintainer.

- [x] 5.3 Ask the maintainer for the captures listed in design.md Open Questions, with the logged-in header stripped, and save them reduced as fixtures under `extension/test/fixtures/ligamagic-card/`:
  - [x] Lightning Bolt card page, fetched logged out: `extension/test/fixtures/ligamagic-card/lightning-bolt.html` (subset). Confirms the codes `ced`, `cedi`, `ptd`, `30a`, `rf30a`, `med`; price 8,00. `me3`, `me4`, `vma` and `tpr` confirmed on the Mana Drain, Sol Ring, Ancestral Recall and Wasteland pages. Recorded in `design.md`.
  - [x] Force of Will card page, fetched logged out: `extension/test/fixtures/ligamagic-card/force-of-will.html`. Three WCD printings (89,90 to 120,00, one inside the base id) are excluded and the price is 326,60 (Alliances). MTGO Masters Edition's code is `med`. Recorded in `design.md`.
  - [x] Winota and Brainstorm card pages, fetched logged out: `extension/test/fixtures/ligamagic-card/winota.html` (Bartz Klauser grouped with Winota, 29,78) and `brainstorm.html` (WCD inside the base id, `me2`/`plist` without listings, 7,54). Recorded in `design.md`.
  - [x] Basic lands and large cards, fetched logged out: Island, Plains and Swamp use a different page (`cardsjson`, 900+ printings, no `cards_editions`); Wastes, snow-covered basics, Command Tower (114 printings) and Arcane Signet (91) use the normal card page, whole. Recorded in `design.md`; basic lands are never looked up.

  Record the findings in `design.md`. Verify: the fixtures exist, and grepping them for the maintainer's name, nick, user id or a 32-hex token finds nothing.

## 6. Card search

- [x] 6.1 Implement `lib/ligamagic/card-search.ts` per design Decision 5: `maintype=1`, a lowercased `query`, `credentials: "omit"`, keeping only card entries and taking `cardId` from `__key`. Map responses to `ok`/`challenge`/`error`/`unrecognized`. Confirm that the content-script request is admitted by CORS, as the capture suggests, and apply the service-worker fallback only if it isn't. Verify with unit tests against `test/fixtures/ligamagic-search/cardsearch-anel-solar.json`, checking that products and Art Cards are dropped and Sol Ring maps to `cardId` 16117, plus challenge and unrecognized cases, plus one manual request from the unpacked build on a real deck page.
  - Done 2026-12-03: from `https://www.ligamagic.com.br` in Edge with the unpacked build, logged out, a `credentials: "omit"` request for "anel solar" returned 200 with the fixture's JSON, readable by the page. No host permission or service-worker fallback is needed. The challenge classification is: HTTP 403, 429 or 503, a redirect off the endpoint, or a captcha-like non-JSON body.
- [x] 6.2 Implement `useCardSearch` per design Decision 6. Verify with fake-timer unit tests for every "Searches are paced by user input" scenario and both challenge scenarios.
- [x] 6.3 Add the search field and results list to the header, shown only on editable decks per design Decision 10, with "nenhuma carta encontrada", "busca indisponível" and the challenge message with its "Ver página original" control. Numbered variants such as "Sol Ring (#249)" stay listed (Art Cards are already dropped in 6.1). Verify with component tests for own deck, collection page and another user's deck.

## 7. Add to deck and price lookup

- [x] 7.1 Add `addCard(searchResult, zone)` to `use-deck` per design Decision 8, applying commander capacity and singleton rules, with Scryfall enrichment by English name. Verify with unit tests for the "User adds a search result to a chosen zone" scenarios.
  - Done 2026-12-03. An added card counts as a local edit, so later captures no longer replace the working copy; the visible "unsaved changes" indicator from the first scenario comes with `isDirty` in 8.1. The card's mana cost comes from a new optional `manaCost` on the Scryfall enrichment, since added cards have no page symbols. Search and price lookups share one per-page blocked state, `lib/ligamagic/request-gate.ts`.
- [x] 7.2 Implement `lib/ligamagic/card-price.ts` per design Decision 7, with a per-page cache by name and the shared `blocked` state. Fill `pageLowestPrice` on the added card. Verify with unit tests for every scenario of the three "Added card's price" requirements:
  - Against `test/fixtures/ligamagic-card/brainstorm.html`: the price is 7,54 (trc #434). FCA #28 "Endwalker" (id 77966) and the numbered variants count. `me2` (2,90) and `plist` (29,95) are skipped for having no listing. Both WCD printings, inside the base id 4214 and under id 58043, are skipped by code. Printings that share an edition `id` are told apart by `num`.
  - Against `test/fixtures/ligamagic-card/winota.html`: the price is 29,78 (Bartz Klauser, FCA #19, id 78017), reading both the object and the array `price` formats.
  - Against `test/fixtures/ligamagic-card/sol-ring.html`: the price is 6,84 (c15). A listing with an empty `num` counts for its edition.
  - Modified copies: a cheaper invalid-code printing is ignored; `p` of 0 and `[]` extras are ignored; all printings excluded gives unknown; a `<title>` English name different from the requested name, or a missing or unparsable `cards_editions`/`cards_stock`, is unrecognized.
  - Against `test/fixtures/ligamagic-card/lightning-bolt.html`: the price is 8,00 (m11 and 4e tie). `ced`, `cedi`, the four `ptd` printings, `30a` and `rf30a` are ignored by code; Alpha (82,80) and Summer Magic (15,75) are ignored for having no listing.
  - Against `test/fixtures/ligamagic-card/force-of-will.html`: the price is 326,60 (ai #42). The three WCD printings (89,90, 102,96 and 120,00, the last inside the base id 3965) are ignored, and `med`/`vma` with empty prices are skipped.
  - Adding a basic land (Island, Wastes) sends no request. Re-adding a card reuses the cached price without a request, and the budget total includes the price.
- [x] 7.3 Add the zone picker to each search result. Verify with `scripts/verify-card-search.mjs`, using stubbed search and card-page responses on a fixture deck page: type a query, add a result to Main Deck, check that the card appears with its price and the budget updates, and check that a stubbed challenge stops further requests.

## 8. Save to LigaMagic

- [x] 8.1 Add baseline/working-copy `isDirty` tracking, the unsaved-changes indicator and `beforeunload` to `use-deck` per design Decision 8. Verify with unit tests: each kind of edit marks the deck dirty, manual price edits and reorders don't, and a fresh capture is clean.
- [x] 8.2 Implement list building and the `sessionStorage` hand-off on the deck page per design Decision 9, step 1, reusing the LigaMagic-import line generator. Verify with unit tests: commander, partner, main, Sideboard-origin and maybe cards each land in the right list.
- [x] 8.3 Implement the editor-page runner per design Decision 9, steps 2 and 4: the new `editor` page kind, the 2-minute freshness check, field filling, `requestSubmit` with `btCadDeck`, the "Salvando no LigaMagic…" overlay, rejection detection and "Voltar ao LigaMagic Deckbuilder Enhancer". Verify with jsdom tests on the 5.1 fixture: fields are filled, unmanaged fields are untouched, the edition field is cleared only when the commander changes, stale or absent entries leave the page untouched, and the restore path works.
- [x] 8.4 Implement the return path on the deck page per design Decision 9, step 3: a submitted entry adopts the fresh capture as baseline, reapplies manual prices and shows "Deck salvo no LigaMagic", and a restore entry restores the dirty working copy. Verify with unit tests for both paths and the "Manual prices survive a save" scenario.
- [x] 8.5 Add `scripts/verify-save.mjs`, which runs the deck page, the editor fixture with the form POST intercepted, and the redirect back. Check that the intercepted body has the expected list fields and the untouched unmanaged fields, and that the deckbuilder is clean afterwards. Verify: the script passes.
  - Done 2026-12-03. Manual prices are marked by a `manualPrice` flag that the price edit sets. The editor runner treats LigaMagic's `#popupAlertMsg` or a shown `.dks-lst-error` line marker as a rejection, as well as the editor still showing 8 s after submitting, or reloading with a submitted entry. A deck page with a returning save opens the deckbuilder even if "original" was remembered. `verify-save.mjs` stubs LigaMagic's `mydecks.saveValidation` (its scripts aren't in the fixture) and answers the POST with a page that redirects itself, because Playwright doesn't route the request a fulfilled 302 leads to. It also checks a rejected save end to end. The real-site check of the POST body and of LigaMagic's own validation stays with 9.2.

## 9. Integration check

- [x] 9.1 Run `npm run typecheck`, `npm test`, `npm run build`, every `scripts/verify-*.mjs` and `openspec validate in-page-deckbuilder-and-card-search --strict`. Verify: all pass.
  - Done 2026-12-03: typecheck, 569 unit tests, both builds and all eleven `scripts/verify-*.mjs` pass in Edge headless; the maintainer ran `npx -y @fission-ai/openspec@latest validate in-page-deckbuilder-and-card-search --strict`: valid.
- [x] 9.2 Maintainer check on the real site with the unpacked build, on a test deck:
  - The deckbuilder appears and toggles to the original page and back.
  - A Portuguese search returns results.
  - An added card shows its price.
  - Moving a Sideboard card and saving updates LigaMagic correctly.
  - Name, description and cover are unchanged after saving.
  - A deliberately invalid card line shows LigaMagic's error, and "Voltar ao LigaMagic Deckbuilder Enhancer" restores the work.

## Workflow follow-up

- Archive the change after review. The archive applies the terminology deltas and removes the `deck-tab-view` requirements. Delete `openspec/specs/deck-tab-view/` if the archive leaves it empty.

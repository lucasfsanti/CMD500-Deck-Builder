# Tasks

## 1. In-page host and lazy UI chunk

- [ ] 1.1 Add a `ui` ESM entry to `extension/scripts/build.mjs` alongside the IIFE `background`/`content` entries, and list `ui.js` in `manifest.json` `web_accessible_resources` for the two LigaMagic origins with `use_dynamic_url: true`. Verify: `npm run build` emits `dist/ui.js` and the built manifest has the entry.
- [ ] 1.2 Create the shadow-root host (`src/content/deckbuilder-host.ts`) per design Decision 1: a fixed full-viewport element with an open shadow root, `panel.css` rewritten from `:root` to `:host`, and `overflow: hidden` on `<html>` only while visible. Verify with a jsdom test: show/hide toggles the host and the overflow style, and the injected CSS has no `:root` selector.
- [ ] 1.3 Add the in-memory capture emitter that `watchPage` publishes to, replacing `relayCapture`, and replay the latest result to late subscribers. Verify with a unit test: a subscriber added after the first capture still receives it.
- [ ] 1.4 Lazily `import(chrome.runtime.getURL("ui.js"))` only on deck view and collection pages, and only when the deckbuilder is to be shown. Verify: a unit test with a mocked import shows other pages never import it, and an updated `scripts/verify-load.mjs` finds the deckbuilder inside the shadow root of a fixture page.

## 2. Move the deckbuilder root in-page

- [ ] 2.1 Turn `TabRoot` into `DeckbuilderRoot`, mounted by `ui.js`. Rename `use-tab-deck` to `use-deck` and have it read from the capture emitter. Port `TabRoot.test.tsx`, `use-tab-deck.test.ts` and `charts-update-on-move.test.ts`. Verify: `npm test` passes.
- [ ] 2.2 Set the theme's `data-theme` on the shadow host instead of the document root. Verify: the updated `use-theme-preference.test.ts` passes, and the jsdom test from 1.2 shows light and dark variables applying inside the shadow root.
- [ ] 2.3 Stop key events from deckbuilder inputs from propagating out of the shadow root. Verify with a unit test: a `keydown` in an organizer input doesn't reach a `document` listener.
- [ ] 2.4 Port `scripts/verify-drag.mjs`, `verify-zone-collapse.mjs`, `verify-header-and-gap-preview.mjs`, `verify-mana-cost-and-filter.mjs`, `verify-legality.mjs` and `verify-export.mjs` to drive the in-page build on a fixture page through the shadow root. Verify: each script passes, which confirms drag and hover preview work inside the shadow DOM.

## 3. View switching; remove the tab view and toolbar action

- [ ] 3.1 Add the global `deckbuilderView` preference (default `"deckbuilder"`), the "Ver página original" header control and the floating "Abrir CMD500" button. Verify with unit tests: the default applies when the key is absent, the choice persists on toggle, and switching back keeps a prior unsaved edit.
- [ ] 3.2 Remove the manifest `action` key, `handleActionClicked` and its listener, keeping `icons`. Update `service-worker.test.ts`. Verify: the tests pass and the built manifest has no `action`.
- [ ] 3.3 Delete `public/tab.html`, `src/tab/tab-entry.tsx`, `use-relayed-capture*`, `use-source-tab-status*`, `src/lib/relay/*`, the `captureUpdate` message and its handler, the `tab` build entry and `scripts/verify-tab-view*.mjs`. Add `scripts/verify-in-page-lifecycle.mjs`: two fixture deck pages in two tabs each show only their own cards. Verify: `npm run typecheck`, `npm test`, `npm run build` and the new script pass, and `grep -rn "tab.html\|captureUpdate\|sourceTabId\|onClicked" extension/src extension/scripts` returns nothing.
- [ ] 3.4 Update `README.md` and `extension/README.md`: the deckbuilder appears over the deck page, the "Ver página original" toggle, and no toolbar click. Rebuild the demo with `npm run build:demo`, adjusting `src/demo/` if it used tab-only hooks. Verify: grepping both READMEs for "própria aba", "nova aba" and "ícone" finds no stale description, and the demo build succeeds.

## 4. Capture: Sideboard origin

- [ ] 4.1 Add `fromSideboard` to `CapturedCard` and `DeckCard`, set by `deck-page-parser.ts` for cards under a Sideboard header, and carry it through organizer moves. Extend `test/fixtures/ligamagic-deck-full.html` with both Sideboard and Maybe headers. Verify: the parser tests cover the "Sideboard origin is recorded" scenario.

## 5. LigaMagic fixtures (needs maintainer input for 5.2)

- [ ] 5.1 From the maintainer's saved editor page (2026-12-03), create a sanitized `extension/test/fixtures/ligamagic-editor/editar.html` that keeps `#formNewDeck` and its fields and drops third-party scripts. Replace `VALID_SEC_UNIQUE_TOKEN` with a dummy value and the user's deck name and lists with neutral sample data. Verify: `grep -riE "[0-9a-f]{32}" extension/test/fixtures/ligamagic-editor` matches only the dummy token.
- [ ] 5.2 Ask the maintainer for three DevTools captures, with cookies, tokens and session headers stripped, and save them sanitized as fixtures:
  - LigaMagic's header search bar in Marketplace mode while typing "Anel Sol": the request URL and parameters, and the response body.
  - The HTML of a LigaMagic card page that shows a lowest price.
  - The HTML of the maintainer's own deck view page, showing the edit link.

  Record the endpoint parameter, response envelope, price selector and edit-link selector in `design.md` and close its Open Question. Verify: the fixtures exist, and the grep from 5.1 finds no token or personal data.

## 6. Card search

- [ ] 6.1 Implement `lib/ligamagic/card-search.ts` per design Decision 5, mapping responses to `ok`/`challenge`/`error`/`unrecognized`. Settle whether the content-script request is admitted by CORS, and apply the service-worker fallback if it isn't. Verify with unit tests against the 5.2 search fixture, including challenge and unrecognized cases, plus one manual request from the unpacked build on a real deck page.
- [ ] 6.2 Implement `useCardSearch` per design Decision 6. Verify with fake-timer unit tests for every "Searches are paced by user input" scenario and both challenge scenarios.
- [ ] 6.3 Add the search field and results list to the header, shown only on editable decks per design Decision 10, with "nenhuma carta encontrada", "busca indisponível" and the challenge message with its "Ver página original" control. Verify with component tests for own deck, collection page and another user's deck.

## 7. Add to deck and price lookup

- [ ] 7.1 Add `addCard(searchResult, zone)` to `use-deck` per design Decision 8, applying commander capacity and singleton rules, with Scryfall enrichment by English name. Verify with unit tests for the "User adds a search result to a chosen zone" scenarios.
- [ ] 7.2 Implement `lib/ligamagic/card-price.ts` per design Decision 7, with a per-page cache and the shared `blocked` state. Fill `pageLowestPrice` on the added card. Verify with unit tests against the 5.2 card-page fixture for every "Added card's lowest price is looked up once" scenario, and check that the budget total includes the price.
- [ ] 7.3 Add the zone picker to each search result. Verify with `scripts/verify-card-search.mjs`, using stubbed search and card-page responses on a fixture deck page: type a query, add a result to Main Deck, check that the card appears with its price and the budget updates, and check that a stubbed challenge stops further requests.

## 8. Save to LigaMagic

- [ ] 8.1 Add baseline/working-copy `isDirty` tracking, the unsaved-changes indicator and `beforeunload` to `use-deck` per design Decision 8. Verify with unit tests: each kind of edit marks the deck dirty, manual price edits and reorders don't, and a fresh capture is clean.
- [ ] 8.2 Implement list building and the `sessionStorage` hand-off on the deck page per design Decision 9, step 1, reusing the LigaMagic-import line generator. Verify with unit tests: commander, partner, main, Sideboard-origin and maybe cards each land in the right list.
- [ ] 8.3 Implement the editor-page runner per design Decision 9, steps 2 and 4: the new `editor` page kind, the 2-minute freshness check, field filling, `requestSubmit` with `btCadDeck`, the "Salvando no LigaMagic…" overlay, rejection detection and "Voltar ao CMD500". Verify with jsdom tests on the 5.1 fixture: fields are filled, unmanaged fields are untouched, the edition field is cleared only when the commander changes, stale or absent entries leave the page untouched, and the restore path works.
- [ ] 8.4 Implement the return path on the deck page per design Decision 9, step 3: a submitted entry adopts the fresh capture as baseline, reapplies manual prices and shows "Deck salvo no LigaMagic", and a restore entry restores the dirty working copy. Verify with unit tests for both paths and the "Manual prices survive a save" scenario.
- [ ] 8.5 Add `scripts/verify-save.mjs`, which runs the deck page, the editor fixture with the form POST intercepted, and the redirect back. Check that the intercepted body has the expected list fields and the untouched unmanaged fields, and that the deckbuilder is clean afterwards. Verify: the script passes.

## 9. Integration check

- [ ] 9.1 Run `npm run typecheck`, `npm test`, `npm run build`, every `scripts/verify-*.mjs` and `openspec validate in-page-deckbuilder-and-card-search --strict`. Verify: all pass.
- [ ] 9.2 Maintainer check on the real site with the unpacked build, on a test deck:
  - The deckbuilder appears and toggles to the original page and back.
  - A Portuguese search returns results.
  - An added card shows its price.
  - Moving a Sideboard card and saving updates LigaMagic correctly.
  - Name, description and cover are unchanged after saving.
  - A deliberately invalid card line shows LigaMagic's error, and "Voltar ao CMD500" restores the work.

## Workflow follow-up

- Archive the change after review. The archive applies the terminology deltas and removes the `deck-tab-view` requirements. Delete `openspec/specs/deck-tab-view/` if the archive leaves it empty.

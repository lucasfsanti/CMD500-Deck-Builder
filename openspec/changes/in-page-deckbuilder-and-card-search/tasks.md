# Tasks

## 1. In-page host and lazy UI chunk

- [ ] 1.1 Add a `ui` ESM entry to `extension/scripts/build.mjs` (alongside the IIFE `background`/`content` entries) and list `ui.js` in `manifest.json` `web_accessible_resources` for the two LigaMagic origins with `use_dynamic_url: true`; verify `npm run build` emits `dist/ui.js` and the built manifest contains the entry.
- [ ] 1.2 Create the shadow-root host (`src/content/deckbuilder-host.ts`): fixed full-viewport element on `document.documentElement`, open shadow root, `panel.css` injected with `:root` → `:host` and `:root[data-theme=…]` → `:host([data-theme=…])` rewriting, `overflow: hidden` on LigaMagic's `<html>` only while visible; verify with a jsdom unit test that show/hide toggles the host and the html overflow style, and that the injected CSS contains no `:root` selector.
- [ ] 1.3 Add an in-memory capture emitter in the content script that `watchPage` publishes to (replacing `relayCapture`), with the latest result replayed to late subscribers; verify with a unit test that a subscriber added after the first capture still receives it.
- [ ] 1.4 Have the content script lazily `import(chrome.runtime.getURL("ui.js"))` only on deck/collection pages and only when the deckbuilder is to be shown; verify with a unit test (mocked import) that unrelated pages never trigger the import, and with `scripts/verify-load.mjs` updated to load a fixture page and find the deckbuilder inside the shadow root.

## 2. Move the deckbuilder root in-page

- [ ] 2.1 Turn `TabRoot` into an in-page `DeckbuilderRoot` mounted by `ui.js` into the shadow root, and rename `use-tab-deck` → `use-deck` reading from the capture emitter instead of `use-relayed-capture`; port `TabRoot.test.tsx`, `use-tab-deck.test.ts` and `charts-update-on-move.test.ts` and verify `npm test` passes.
- [ ] 2.2 Make the theme toggle set `data-theme` on the shadow host instead of the document root; verify `use-theme-preference.test.ts` (updated) passes and that the light/dark variables apply inside the shadow root in the jsdom test from 1.2.
- [ ] 2.3 Stop key events from the deckbuilder's inputs from propagating out of the shadow root; verify with a unit test that a `keydown` in an organizer input does not reach a listener on `document`.
- [ ] 2.4 Port `scripts/verify-drag.mjs`, `verify-zone-collapse.mjs`, `verify-header-and-gap-preview.mjs`, `verify-mana-cost-and-filter.mjs`, `verify-legality.mjs` and `verify-export.mjs` to drive the in-page build on a fixture page (querying through the shadow root); verify each script passes, which confirms dnd-kit drag and hover preview work inside the shadow DOM.

## 3. View switching and toolbar toggle

- [ ] 3.1 Add the global `deckbuilderView` preference (`chrome.storage.local`, default `"deckbuilder"`) and the "Ver página original" header control plus the small "Abrir CMD500" floating button shown while the original page is visible; verify with unit tests covering default-when-absent, persistence on toggle, and that switching back preserves a prior local edit (in-page-deckbuilder spec scenarios).
- [ ] 3.2 Replace `handleActionClicked`'s open/focus-tab logic with a `toggleDeckbuilder` message to the active tab's content script, sent only on matching pages; update `service-worker.test.ts` and verify it covers both the matching-page toggle and the no-op on unrelated pages.
- [ ] 3.3 Verify per-page scoping with a new `scripts/verify-in-page-lifecycle.mjs` (replacing `verify-tab-view-lifecycle.mjs`): two fixture deck pages in two tabs show only their own cards, and an edit in one does not appear in the other; script passes.

## 4. Remove the tab-view architecture

- [ ] 4.1 Delete `public/tab.html`, `src/tab/tab-entry.tsx`, `use-relayed-capture*`, `use-source-tab-status*`, `src/lib/relay/*`, the `captureUpdate` message type and handler, the `tab` build entry and `scripts/verify-tab-view*.mjs`; verify `npm run typecheck`, `npm test` and `npm run build` all pass and `grep -rn "tab.html\|captureUpdate\|sourceTabId" extension/src extension/scripts` returns nothing.
- [ ] 4.2 Update `README.md` ("Como funciona", use-case walkthroughs, architecture summary) and `extension/README.md` to describe the deckbuilder appearing over the LigaMagic deck page and the "Ver página original" toggle; verify by grepping both files for "própria aba"/"nova aba" and confirming no stale description remains.
- [ ] 4.3 Rebuild the static demo (`npm run build:demo`), adjusting `src/demo/` if it depended on tab-only hooks; verify the demo build succeeds and `docs/index.html` still renders the deck.

## 5. LigaMagic editor investigation (needs maintainer input)

- [ ] 5.1 Obtain from the maintainer a DevTools capture of LigaMagic's deck editor: the request(s) their card search field makes and a sample response, the request their add-card action makes, and the saved editor page HTML — with cookies, tokens and session headers stripped; record findings (endpoint, method, parameters, response shape, editor zone options, how the page updates after an add) in this change's `design.md` under Decision 5, and verify the Open Question there is closed.
- [ ] 5.2 Save sanitized fixtures under `extension/test/fixtures/ligamagic-editor/` (editor page HTML, search response, add response, and a challenge/blocked response example); verify no cookie, token or personal data appears in them (`grep -riE "cookie|token|session|@" extension/test/fixtures/ligamagic-editor` returns only expected field names).

## 6. Card search

- [ ] 6.1 Implement `LigaMagicEditorAdapter` (`src/lib/ligamagic-editor/`) per design Decision 5 using the strategy chosen in 5.1: `isAvailable`, `supportedZones`, `search` mapping responses to `ok`/`challenge`/`error`/`unrecognized`; verify with unit tests against the 5.2 fixtures, including the challenge and unrecognized-markup cases.
- [ ] 6.2 Implement the `useCardSearch` hook per design Decision 6 (≥3 chars, 300 ms debounce, abort-previous, per-page cache, `blocked` after challenge/error with no retries); verify with fake-timer unit tests for each card-search "Searches are paced by user input" scenario and the challenge scenarios.
- [ ] 6.3 Add the search field and results list to the deckbuilder header, shown only when `isAvailable()` is true, with "nenhuma carta encontrada", "busca indisponível" and the challenge message (with a control that shows the original page); all copy in PT-BR; verify with component tests covering own deck, collection page and another user's deck.

## 7. Add to deck

- [ ] 7.1 Implement `addCard` in the adapter per design Decision 5 (prefer driving LigaMagic's own add controls); verify with unit tests against the 5.2 fixtures for success, rejection and challenge outcomes.
- [ ] 7.2 Add the zone picker on each search result, limited to `supportedZones()`, and `addConfirmedCard` in `use-deck` per design Decision 7 (wait for capture by name, apply chosen zone, singleton/"já estava no deck", 10 s "recarregue a página" fallback, local edits preserved); verify with unit tests for each "Added card appears in the deckbuilder" scenario and the "Add fails" scenario.
- [ ] 7.3 Add `scripts/verify-card-search.mjs` that, on the editor fixture page with the search endpoint stubbed, types a query, adds a result to Main Deck, and checks the card appears in the zone with the budget updated, and that a stubbed challenge response stops further requests; verify the script passes.

## 8. Integration check

- [ ] 8.1 Run `npm run typecheck`, `npm test`, `npm run build` and every `scripts/verify-*.mjs`; then `openspec validate in-page-deckbuilder-and-card-search --strict`; all pass.
- [ ] 8.2 Manual check by the maintainer on the real LigaMagic site with the unpacked build: deckbuilder appears on their deck page, toggles to the original page and back, a search returns results, adding a card saves it to the LigaMagic deck (visible after reloading), and the rest of LigaMagic's pages show no extension UI.

## Workflow follow-up

- Archive the change after review; the archive applies the terminology deltas and removes the `deck-tab-view` spec's requirements (delete the then-empty `openspec/specs/deck-tab-view/` if archive leaves it).

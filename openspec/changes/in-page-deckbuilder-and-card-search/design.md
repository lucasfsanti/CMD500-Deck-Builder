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
  - Other fields CMD500 doesn't manage: `deck_nome`, `deck_formato`, `deck_privacidade`, `txt_descricao`, `txt_deck_commander_edicao`, companion, oathbreaker and signature spell, `txt_capa_deck` and `txt_card_capa`.
- **Save validation.** `onsubmit` runs `mydecks.saveValidation('list', …)`. That checks the deck name, format, per-list uniqueness and the format's min/max card counts, and posts `opc=validateDeckList` to `/ajax/decks/admin.php`. Errors come back marked per list line. Card names are matched against both English and Portuguese names (`getCardDataFromJSON`). The saved list mixes accent-free Portuguese names and English names.
- **Editor's "@" search.** It isn't a server query. The editor downloads a daily static file of card names (`repositorio.sbrauble.com/arquivos/txt/sistemaDeck_<date>.js`, credentials omitted) and filters it in the browser. The editor also loads `refactored_tcgs_cards_tcg_1_<date>.js`, a ~9 MB map of `{ id, en, pt, im, ed }` with no prices.
- **Site search bar.** In Marketplace mode, the header search bar uses `https://www.clubedaliga.com.br/api/cardsearch?tcg=1&category=cards` through LigaMagic's jQuery autocomplete, with `minChars: 3`, `deferRequestBy: 250` and `params: { maxQuantity: 8 }`. Its result formatter reads `sNomeIdiomaPrincipal`, `sNomeIdiomaSecundario` and `sSiglaEdicao`. The exact query parameter and response envelope have not been captured yet.
- **Still unknown:**
  - How LigaMagic's card page shows the lowest price.
  - How a deck view page marks that the current user can edit it, for example an edit link to `?view=dks/editar&id=<id>`.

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
`content.js` remains a small IIFE: page detection, capture, the view toggle, the "Abrir CMD500" button and the save runner. On deck view and collection pages it runs `import(chrome.runtime.getURL("ui.js"))`. `ui.js` is listed in `web_accessible_resources` for the LigaMagic origins with `use_dynamic_url: true`.

*Alternative:* bundling React into `content.js`. It would load on every LigaMagic page, and match patterns can't target query strings like `?view=dks/deck`.

### 3. Capture feeds the UI in-process; relay and toolbar action are deleted
A small in-memory emitter in the content script receives `watchPage` results and replays the latest one to late subscribers. The following are removed: `use-relayed-capture`, `use-source-tab-status`, `lib/relay/*`, `captureUpdate`, `tab.html`, the `tab` build entry, the manifest `action` key and `action.onClicked`. The `icons` key stays, since the store and `chrome://extensions` need it.

### 4. View choice is one global `chrome.storage.local` key
`deckbuilderView: "deckbuilder" | "original"`, defaulting to `"deckbuilder"`. It is read on page load and written by the two toggles. Other open tabs aren't switched live.

### 5. Search uses the same service as LigaMagic's header search bar
`lib/ligamagic/card-search.ts` calls the `clubedaliga.com.br/api/cardsearch?tcg=1&category=cards` endpoint from the content script. It uses the same query parameter, `maxQuantity` and credentials mode as LigaMagic's own autocomplete, with no added or spoofed headers. It maps each result to `{ namePrimary, nameSecondary?, editionCode? }`. Because the content script runs on LigaMagic's origin, the request carries the same origin as LigaMagic's own bar, which is why it goes there rather than to the service worker. If the endpoint's CORS policy doesn't admit content-script requests, `clubedaliga.com.br` is added to `host_permissions` and the request moves to the service worker, using the same parameters.

*Alternatives considered:*
- The editor's static name file: no per-query requests, but it is a 2.6 MB download and only exists on the editor page.
- The Scryfall autocomplete: English only. The maintainer chose LigaMagic's own search.

### 6. Pacing lives in one hook, mirroring LigaMagic's own bar
`useCardSearch` waits for at least 3 characters and a 250 ms pause (LigaMagic's own `minChars`/`deferRequestBy`). It keeps one `AbortController` per page, aborting the previous request, and a `Map<normalizedQuery, results>` cache for the page's lifetime. After a `challenge` or `error` it enters a `blocked` state and sends nothing until the user types again after choosing "Ver página original". There is no retry anywhere.

### 7. Added card's price: one same-origin GET of LigaMagic's card page
`lib/ligamagic/card-price.ts` fetches LigaMagic's own card page for the chosen card (same origin, `credentials: "same-origin"`), parses it with `DOMParser`, and extracts the lowest price shown, which is the same value the deck page shows. The result goes into the card's `pageLowestPrice`. Lookups are cached by normalized name for the page's lifetime and share the search hook's `blocked` state. Responses are classified like this:
- Non-2xx, a redirect to a challenge, or an unrecognizable page → `challenge`, `error` or `unrecognized`.
- `unrecognized` leaves the price unknown, as the spec requires.

*Alternative:* waiting for the price to appear after saving. That's what happens anyway for the saved deck, but the maintainer wants the price on add.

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

   Lines use the same `<qty> <name>` generator as the LigaMagic-import export, with each card's canonical English name, or the search result's name for cards without one. It then writes `cmd500:pendingSave:<deckId>` to `window.sessionStorage` as `{ createdAt, status: "pending", lists, workingCopy, manualPrices }`. `sessionStorage` is per tab and survives same-origin navigation, so "same tab" needs no tab id. Finally it navigates to `?view=dks/editar&id=<deckId>`.
2. **Run on the editor page.** The content script recognizes the new page kind `editor`. If there is a pending save for that id that is younger than 2 minutes, it shows a "Salvando no LigaMagic…" overlay and waits for `#formNewDeck`. It then sets the five list fields, clearing `txt_deck_commander_edicao` only if the commander name changed, and dispatches `input`/`change`. It sets `status: "submitted"` and calls `form.requestSubmit(form.querySelector('[name="btCadDeck"]'))`, so LigaMagic's own `onsubmit` validation and request run. A stale entry is deleted untouched.
3. **On success.** The redirect lands on the deck page. With `status: "submitted"` present, the deckbuilder takes the fresh capture as both baseline and working copy, reapplies `manualPrices` by name, deletes the entry, and shows "Deck salvo no LigaMagic".
4. **On rejection.** If the editor page is still there 8 s after submitting, or a LigaMagic validation popup appears, the overlay is removed so LigaMagic's own messages and line markers are visible. A floating "Voltar ao CMD500" button is shown. It sets `status: "restore"` and navigates back. The deck page then restores `workingCopy` as the working copy, still dirty.

*Alternatives considered:*
- POSTing the form body directly. That needs the CSRF token and every unmanaged field reproduced, and it skips LigaMagic's validation.
- Doing the save in a hidden iframe or background tab. The user couldn't see LigaMagic's errors, and it looks more like automation than the user's own save.

### 10. Editability detection
The deck view page is editable when it contains LigaMagic's own link to `?view=dks/editar&id=<deckId>`. The exact selector is confirmed from a real deck page capture (task group 5). Search and save are shown only then.

### 11. Terminology-only spec deltas
Five specs say "full-tab view". They get MODIFIED deltas that only swap in "deckbuilder view".

## Risks / Trade-offs

- [LigaMagic changes the editor form, search service or card page] → Each lives in its own module, tested against recorded fixtures. Search and price degrade to "busca indisponível" or an unknown price. Save stops and leaves LigaMagic's editor visible rather than guessing.
- [Saving overwrites a change made on LigaMagic after the deck was captured, for example in another tab] → The same thing happens when a user saves an outdated LigaMagic editor. Release notes say so. Detecting it would need a fresh capture before saving, which is a possible follow-up.
- [Saving changes quantities LigaMagic had, such as 2 copies of a non-basic in the maybeboard] → The save writes what the deckbuilder shows, which already applies the singleton rule on capture. It is called out in release notes. A follow-up could keep original Maybeboard quantities.
- [LigaMagic's format rules (min/max card counts) reject an in-progress deck] → That's LigaMagic's own validation and is surfaced as-is, with the work restored through "Voltar ao CMD500".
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

## Open Questions

- The search endpoint's query parameter and response envelope, the card page's lowest-price markup, and the deck page's edit-link markup. Task group 5 records them from a maintainer capture. None of them changes the modules, specs or tasks above.

# Design

## Context

See proposal.md, "Why". The parts of today's architecture that shape this design:

- The content script (`src/content/content-script.ts`) is a capture-only IIFE bundle. It parses the page with `watchPage` + `parseDeckPage` / `parseCollectionPage` and relays each `CaptureResult` to the service worker (`captureUpdate`). The service worker stores it in `chrome.storage.session`, keyed by source tab, for `tab.html` to read through `use-relayed-capture`.
- `TabRoot` and its hooks (`use-tab-deck`, `use-theme-preference`, `use-name-language-preference`) render the whole UI. `panel.css` is imported as text and injected as a `<style>`. Its theme variables sit on `:root` / `:root[data-theme="light"]`. The UI uses no React portals.
- `use-tab-deck` keeps a working copy. Once any local edit happens (`hasLocalEdits`), later captures are ignored. Captured card ids come from a per-parse counter (`capture-N`), so they are not stable across re-captures. Only card names are.
- Scryfall lookups go through the service worker (`backgroundClient`), and they work the same from a content script.
- LigaMagic's editor search and add-card behavior has not been observed yet: the endpoints, whether the UI drives them, CSRF tokens, response shape, and which zones the editor can add to. The test fixtures are small synthetic pages.

## Goals / Non-Goals

**Goals:**
- Reuse every existing UI component and organizer, budget, legality, analytics and export module unchanged. Only the composition root and the data-source hook change.
- Keep search/add knowledge of LigaMagic behind one adapter, so its unknown internals can be filled in, and later fixed, without touching the UI.
- Keep non-deck LigaMagic pages as light as they are today.

**Non-Goals:**
- Supporting LigaMagic pages other than the deck and collection pages capture already recognizes.
- Any request to LigaMagic that the user didn't trigger through the search field or the add action.

## Decisions

### 1. Full-viewport fixed overlay in a shadow root, with the LigaMagic page left intact underneath
The content script appends one host element to `document.documentElement`, styled `position: fixed; inset: 0; z-index: 2147483647`, with an open shadow root. `panel.css` goes inside the shadow root, with `:root` rewritten to `:host` (and `:root[data-theme=…]` to `:host([data-theme=…])`) so theme variables stay scoped. While the overlay is visible, the content script sets `overflow: hidden` on LigaMagic's `<html>` so the page underneath doesn't scroll behind it. Hiding the overlay removes that style.

*Alternatives considered:* hiding or removing LigaMagic's deck container and mounting in its place. That would fight LigaMagic's layout (the reason the 320px panel was dropped), and removing nodes would break both capture and LigaMagic's own editor. An `<iframe>` of an extension page avoids CSS isolation issues but brings back cross-context messaging and loses direct access to the page's DOM, which search/add needs.

### 2. Content script stays tiny; the UI is a lazily imported ESM chunk
`content.js` remains a small IIFE: page detection, capture, the view-choice toggle and the "Abrir CMD500" button. On a matching page it runs `import(chrome.runtime.getURL("ui.js"))`, which mounts React into the shadow root. `ui.js` (plus its stylesheet, if one is split out) is listed in `web_accessible_resources` for the LigaMagic origins, with `use_dynamic_url: true` so the page can't use a fixed URL to detect the extension. The build adds an ESM entry for `ui.js` next to the IIFE entries.

*Alternative:* bundling React into `content.js`. Simpler, but it adds the whole UI to every LigaMagic page load, and manifest match patterns can't target only `?view=dks/deck` URLs.

### 3. Capture feeds the UI in-process; the relay is deleted
The UI root takes captures directly from `watchPage` through an in-memory subscription (a tiny event emitter in the content script). `use-relayed-capture`, `use-source-tab-status`, `lib/relay/*`, the `captureUpdate` message, `tab.html` and the `tab` build entry are removed. The service worker keeps Scryfall lookups and the duel banlist. `action.onClicked` becomes a `chrome.tabs.sendMessage(tab.id, { type: "toggleDeckbuilder" })` to the content script, sent only when `detectLigaMagicPage(tab.url) !== "none"`.

### 4. View choice is one global `chrome.storage.local` key
`deckbuilderView: "deckbuilder" | "original"`, defaulting to `"deckbuilder"` when absent. The toggle writes it. Other open tabs aren't switched live: the choice applies on the next page open, which is what the spec requires. While the original page is shown, the content script renders only a small fixed "Abrir CMD500" button in its own shadow root. That button is the "visible way to return" the spec requires.

### 5. `LigaMagicEditorAdapter`: one interface, implemented after observing LigaMagic
```ts
interface LigaMagicEditorAdapter {
  isAvailable(): boolean;                                   // editor present on this page
  supportedZones(): Zone[];                                 // zones the editor can add to
  search(query: string, signal: AbortSignal): Promise<SearchOutcome>;
  addCard(result: SearchResult, zone: Zone): Promise<AddOutcome>;
}
type SearchOutcome = { kind: "ok"; results: SearchResult[] } | { kind: "challenge" } | { kind: "error" } | { kind: "unrecognized" };
type AddOutcome = { kind: "ok" } | { kind: "challenge" } | { kind: "error" } | { kind: "unrecognized" };
```
The adapter runs in the content script, so it is on LigaMagic's own origin with the user's own session. The implementation is chosen from what the investigation (task group 1) finds, in this order of preference:
- **Search:** if LigaMagic's own field calls a same-origin endpoint, call that endpoint with `fetch` the same way (same URL, method and parameters, `credentials: "same-origin"`, no added or spoofed headers). If the field only works through LigaMagic's page JavaScript, drive the real input (set its value, dispatch `input`/`keyup`) and read the suggestion list it renders.
- **Add:** prefer driving LigaMagic's real add controls (their field, zone selector and submit) over calling the endpoint directly. Their own JavaScript then updates the page, so capture sees the new card naturally, and any CSRF token or form state is handled by LigaMagic's code rather than reimplemented. Fall back to a direct same-origin request only if UI-driving proves unreliable, and then reload the deck section the way LigaMagic itself does, or ask the user to reload.

Challenge detection: a non-2xx status, a redirect to a challenge path, an HTML response where JSON was expected, or a known challenge marker in the response. Each of these maps to `challenge` or `error` and never to a retry.

*Alternative:* doing the requests from the service worker or an extension page. Rejected because they would carry a different origin and cookie context than LigaMagic's own field, which is exactly what gets flagged as automated.

### 6. Pacing lives in one hook, outside the adapter
A `useCardSearch` hook applies the spec's rules in one place: at least 3 characters, a 300 ms debounce, one `AbortController` per page that aborts the previous search, and an in-memory `Map<normalizedQuery, results>` cache for the page's lifetime. After any `challenge` or `error` it enters a `blocked` state that sends nothing until the user types again after choosing "Ver página original". There is no retry logic anywhere.

### 7. Added cards merge into the working copy by name
`use-tab-deck` becomes `use-deck` and gains `addConfirmedCard(name, zone)`. After `addCard` returns `ok`, the hook waits for the next capture that contains a card with that name (names are the stable key, since capture ids aren't). It takes that `CapturedCard`, overrides its zone with the user's chosen zone (LigaMagic may file a Maybeboard add under Sideboard), and inserts it into the working copy through `toDeckCard`, so singleton normalization and enrichment apply. If the working copy already has that non-basic card, it isn't duplicated and the UI says "já estava no deck". Local edits are untouched. If no capture contains the card within 10 s, the UI shows "Adicionada no LigaMagic; recarregue a página para vê-la aqui", since the card is saved on LigaMagic either way.

### 8. Terminology-only spec deltas
Five specs say "full-tab view". They get MODIFIED deltas that only swap in "deckbuilder view", so the archived specs don't describe a tab that no longer exists. Their behavior is unchanged.

## Risks / Trade-offs

- [LigaMagic's editor internals are unknown and may be impossible to drive from an isolated-world content script, for example if their autocomplete only reacts to trusted events] → Task 1 is a gated investigation. If neither search strategy works, the change ships the in-page deckbuilder with the search field showing "busca indisponível", which the spec already allows, and search becomes its own follow-up.
- [LigaMagic changes its markup or endpoints] → The adapter returns `unrecognized`, and the spec's "busca indisponível" degradation keeps the rest of the deckbuilder working. Adapter tests run against fixtures recorded during task 1.
- [LigaMagic's page CSS or JavaScript interferes with the overlay (focus traps, global key handlers, scroll locking)] → Shadow DOM isolates styles. Key events inside the shadow root are stopped from propagating to the document when they come from our inputs, so LigaMagic shortcuts don't fire while typing in the search field.
- [dnd-kit pointer handling inside a shadow root] → The drag verify scripts run against the in-page build before the old tab code is deleted.
- [`web_accessible_resources` exposes the extension to fingerprinting] → `use_dynamic_url: true`. Only the UI chunk is exposed.
- [Users lose the "frozen copy after closing the source tab" behavior] → Accepted. The proposal marks this as breaking, and export remains the way to keep a copy.
- [Overlay covers LigaMagic ads or notices the user needs to see, such as login expiry] → "Ver página original" is always one click away, and challenges or blocks send the user there explicitly.

## Migration Plan

1. Build the in-page root and lazy UI chunk alongside the existing tab view, then verify parity with the existing verify scripts run in-page.
2. Switch `action.onClicked` to the toggle, and delete `tab.html`, the relay, the mapping and the related hooks and tests in the same change.
3. Add search/add behind the adapter, once task 1 has produced fixtures.
4. Ship as a minor version bump with release notes in PT-BR. Rollback means reinstalling the previous build: there is no stored data to migrate besides the new `deckbuilderView` key, which the old version ignores.

## Open Questions

- The exact LigaMagic search and add endpoints and parameters, the response shape, and the editor's zone options. Task 1 answers these from a DevTools capture provided by the maintainer, with cookies and tokens stripped. Whatever the answer, the adapter interface and specs stay the same.

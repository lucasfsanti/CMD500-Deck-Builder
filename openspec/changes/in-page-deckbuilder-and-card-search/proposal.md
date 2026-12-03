# Proposal

## Why

The deckbuilder lives in its own extension tab but still depends on the LigaMagic deck tab staying open, since that page is the only source of deck data. That gives the user two tabs to juggle and, when the source tab closes, a frozen copy that can no longer sync. Users also have no way to add a card from inside CMD500. They have to switch back to LigaMagic's editor, add the card there, and come back. Rendering the deckbuilder directly over the LigaMagic deck page fixes both: one tab, a data source that is always present, and direct access to LigaMagic's own editor for searching and adding cards.

The extension already tried an in-page UI once, as a 320px side panel, and dropped it on 2026-08-22 (`deck-tab-view-and-analytics`) because there wasn't room for the visual view and charts. This change takes over the whole viewport instead, so the deckbuilder keeps the full width it has today.

## What Changes

- **BREAKING**: The deckbuilder no longer opens in a separate extension tab (`tab.html`). On a LigaMagic deck or collection page, the extension now renders the full deckbuilder over the page at full viewport size, inside an isolated shadow DOM. LigaMagic's own page stays loaded and working underneath.
- A "Ver página original" control switches between the deckbuilder and LigaMagic's own page without reloading. The toolbar icon does the same on a matching page. The last choice is remembered and applies the next time a matching page opens.
- New card search: a search field in the deckbuilder header returns cards the way LigaMagic's own editor search does. Searches run from the page itself, with the user's own session, and only on user input: debounced, at most one request in flight, no prefetching, and no automated or bulk lookups.
- New add-to-deck: the user picks a search result and a destination zone, and the extension adds the card through LigaMagic's own editor action. The card is saved to the user's real LigaMagic deck. The existing page capture then supplies the card's price, artwork and mana cost.
- If LigaMagic answers a search or add with an error, a block, or a verification challenge (captcha), the extension stops and tells the user to resolve it on the original page. It never tries to get around it.
- Adding cards is offered only when the page exposes LigaMagic's deck editor (the user's own deck). On collection pages and on decks owned by someone else, the search field is hidden.
- **BREAKING**: The `tab.html` page, the cross-tab capture relay, the source-tab/view-tab mapping, and the "no longer live-synced" degraded state are removed. The deckbuilder now runs in the same document as the capture.

## Non-goals

- Syncing organizer edits (zone moves, quantity, removal, manual prices) back to LigaMagic. Those stay local, and export remains the way to take them back, unchanged.
- Fetching prices for cards that aren't in the deck, or for many cards at once.
- Adding cards on collection pages.

## Capabilities

### New Capabilities
- `in-page-deckbuilder`: Hosting the deckbuilder over the LigaMagic deck/collection page at full viewport size, switching between it and the original page, and remembering that choice.
- `card-search`: Searching for cards through LigaMagic's own editor search, adding a chosen card to a zone through LigaMagic's own editor action, the user-paced request rules, and how blocks and challenges are surfaced.

### Modified Capabilities
- `deck-tab-view`: All requirements removed. The separate tab, per-source-tab scoping, cross-tab sync and degraded mode are replaced by `in-page-deckbuilder`.
- `deck-page-capture`: Activation no longer says "without injecting any UI into the page". On a matching page the extension now captures data and also hosts the deckbuilder there.
- `card-name-language`, `panel-theming`, `deck-analytics`, `card-visual-view`, `localization`: Requirements that say "full-tab view" now refer to the in-page deckbuilder view. Behavior is otherwise unchanged.

## Impact

- `extension/src/content/content-script.ts`: grows from capture-only into capture plus mounting the deckbuilder (lazy-loaded so non-deck LigaMagic pages stay light) and the LigaMagic editor adapter used by search/add.
- `extension/src/tab/*`: `TabRoot` and its hooks move to an in-page root. `use-relayed-capture`, `use-source-tab-status` and the relay are deleted. `use-tab-deck` reads capture directly and learns to merge cards added through search into the working copy.
- `extension/src/background/service-worker.ts`: drops the `captureUpdate` relay and the open/focus-tab logic. The toolbar click now toggles the in-page view. Scryfall messaging is unchanged.
- `extension/src/lib/relay/*` and `extension/public/tab.html`: removed.
- `extension/public/manifest.json`: adds `web_accessible_resources` for the lazily loaded UI bundle, CSS and fonts. No new host permissions.
- `extension/scripts/build.mjs` and the `verify-tab-view*.mjs` scripts: change from building and checking a tab page to building and checking the in-page bundle.
- External dependency: LigaMagic's editor search and add-card behavior, which is undocumented and has not been captured yet. Design and tasks treat this as a pending investigation behind an adapter.
- README sections describing "clicks the icon and it opens in its own tab".

# Proposal

## Why

The deckbuilder lives in its own extension tab but still depends on the LigaMagic deck tab staying open, since that page is its only data source. The user ends up juggling two tabs, and when the source tab closes they're left with a frozen copy. Everything done in LigaMagic Deckbuilder Enhancer also stays local: the only way to get changes back to LigaMagic is to export, open LigaMagic's editor and paste. And there's no way to add a new card at all without leaving LigaMagic Deckbuilder Enhancer.

This change renders the deckbuilder directly over the LigaMagic deck page, lets the user search for and add cards with their price shown right away, and saves the organized deck back to LigaMagic through LigaMagic's own deck editor.

The extension already tried an in-page UI once, as a 320px side panel, and dropped it on 2026-08-22 (`deck-tab-view-and-analytics`) because there wasn't room for the visual view and charts. This change takes over the whole viewport instead, so the deckbuilder keeps the full width it has today.

## What Changes

- **BREAKING**: The deckbuilder no longer opens in a separate extension tab (`tab.html`). On a LigaMagic deck view page or collection page, it renders over the page at full viewport size, inside an isolated shadow DOM, while LigaMagic's page stays loaded underneath.
- **BREAKING**: The toolbar icon no longer does anything. All controls live on the page: a "Ver página original" control switches to LigaMagic's own page without reloading, and a floating "Abrir LigaMagic Deckbuilder Enhancer" button switches back. The last choice is remembered.
- New card search in the deckbuilder header. It returns the cards that LigaMagic's own site-wide search bar (in Marketplace mode) returns, using the same search service that bar uses, with the same pacing: at least 3 characters, a short pause after typing, one request at a time, and nothing automatic.
- New add-to-deck: the user picks a result and a zone. The card enters the deckbuilder right away, and its lowest LigaMagic price is looked up with one request to the card's LigaMagic card page, from the per-edition prices in its inline data, so budget totals stay accurate before saving. The price is the lowest across every edition and LigaMagic variant of the card, excluding Art Cards and invalid editions such as WCD. Artwork, type and mana cost come from the existing Scryfall enrichment.
- New "Salvar no LigaMagic": writes the deckbuilder's current deck (commander, partner, main deck, sideboard and maybeboard) into LigaMagic's own deck editor page and submits it with LigaMagic's own save button and validation. Adds, moves, quantity changes and removals all reach the user's real LigaMagic deck. Unsaved changes are shown and survive the save round trip if LigaMagic rejects it.
- Maybeboard cards that LigaMagic stores under Sideboard keep that origin and are saved back to Sideboard, so saving never moves a card on LigaMagic that the user didn't move.
- Any error, block or verification challenge (captcha) from LigaMagic stops the operation and sends the user to LigaMagic's own page to resolve it. The extension never retries, solves or evades it.
- **BREAKING**: `tab.html`, the cross-tab capture relay, the source/view tab mapping, the "no longer live-synced" degraded state and the toolbar `action` are removed.

## Non-goals

- Saving deck fields LigaMagic Deckbuilder Enhancer doesn't manage (name, format, description, privacy, companion, cover card, commander printing). The save leaves LigaMagic's values for those untouched.
- Any price lookup that isn't the single lookup for a card the user just added.
- Adding cards or saving on collection pages.

## Capabilities

### New Capabilities
- `in-page-deckbuilder`: Hosting the deckbuilder over the LigaMagic deck/collection page at full viewport size, switching between it and the original page, and remembering that choice.
- `card-search`: Searching cards through LigaMagic's own search service, adding a chosen card to a zone, fetching that card's lowest LigaMagic price once, the user-paced request rules, and how blocks and challenges are surfaced.
- `ligamagic-deck-save`: Saving the deckbuilder's deck to the user's LigaMagic deck through LigaMagic's own editor page and save button, tracking unsaved changes, and recovering when LigaMagic rejects the save.

### Modified Capabilities
- `deck-tab-view`: All requirements removed. The separate tab, toolbar trigger, per-source-tab scoping, cross-tab sync and degraded mode are replaced by `in-page-deckbuilder`.
- `deck-page-capture`: Activation now also hosts the deckbuilder on the page, and capture remembers which Maybeboard cards came from LigaMagic's Sideboard.
- `card-name-language`, `panel-theming`, `deck-analytics`, `card-visual-view`, `localization`: Requirements that say "full-tab view" now refer to the in-page deckbuilder view. Behavior is otherwise unchanged.

## Impact

- `extension/src/content/content-script.ts`: grows from capture-only into capture plus the deckbuilder host on deck/collection pages (UI lazy-loaded), and a save runner on LigaMagic's deck editor page (`?view=dks/editar&id=…`) that only acts when a save is pending.
- `extension/src/tab/*`: `TabRoot` and its hooks move to an in-page root. The relay hooks are deleted. `use-tab-deck` becomes `use-deck`, gaining add, unsaved-change tracking and save.
- `extension/src/background/service-worker.ts`: drops the `captureUpdate` relay and the `action.onClicked` handler. Scryfall messaging is unchanged.
- `extension/src/lib/relay/*`, `extension/public/tab.html`: removed. `manifest.json`: `action` removed, `web_accessible_resources` added for the lazy UI chunk. The `clubedaliga.com.br` search host is reached from the LigaMagic page context the same way LigaMagic's own search bar reaches it, so whether a host permission is needed is settled during implementation.
- `extension/src/lib/capture/deck-page-parser.ts` and `CapturedCard`: record the Sideboard origin.
- External dependencies on LigaMagic internals, observed from a maintainer-provided capture on 2026-12-03: the editor form (`#formNewDeck`, its list fields and its `btCadDeck` submit), the site search service's request and response, the card page's inline `cards_editions` and `cards_stock` data and the deck page's edit link. All of them are recorded in `design.md` with fixtures.
- README sections describing "click the icon and it opens in its own tab" and the export-to-import workflow.

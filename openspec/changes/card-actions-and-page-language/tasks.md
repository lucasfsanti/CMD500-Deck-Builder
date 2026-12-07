# Tasks

## 1. Names follow the page

- [x] 1.1 The parser reports `nameLanguage` ("en" when a card's link text differs from its `data-lc-name`); `useDeck` exposes it. Verify: `deck-page-parser.test.ts`, `content-script.test.ts`.
- [x] 1.2 Remove the PT/EN toggle, its preference hook and the Name-sort language snapshot. Verify: `DeckbuilderRoot.test.tsx`, `verify-card-search.mjs`, `verify-load.mjs`.

## 2. Card actions

- [x] 2.1 `QuantityField` replaces `QuantityStepper` in rows and tiles, for every card; commander slots read-only. Verify: `QuantityField.test.tsx`, `CardRow.test.tsx`, `CardVisualTile.test.tsx`, `verify-in-page-lifecycle.mjs`, `verify-legality.mjs`.
- [x] 2.2 Menu items: quantity up/down, copy name, LigaMagic and Scryfall pages. Verify: `CardContextMenu.test.tsx`, `DeckbuilderRoot.test.tsx`, `verify-load.mjs`.
- [x] 2.3 The Comandante can be removed; an empty Comandante group stays as a drop target in commander formats. Verify: `ZoneSection.test.tsx`, `DeckbuilderRoot.test.tsx`, `verify-commander-change.mjs`.

## 3. Commanders

- [x] 3.1 The second card under "Comandante" is the partner. Verify: `deck-page-parser.test.ts`.
- [x] 3.2 Partner zone labelled "Comandante Parceiro". Verify: the test suites above.
- [x] 3.3 Changing the commander and adding a partner reach LigaMagic's editor form. Verify: `verify-commander-change.mjs`.
- [x] 3.4 Save a deck with each partner kind and with a Companion on LigaMagic itself, and record what LigaMagic shows and accepts. Done on a private test deck (id 10328354), 2026-12-07; see the proposal.
- [x] 3.5 Read every section of the tab (Sideboard, Maybeboard and Companion are plain divs in Commander decks); skip the Companion section. Verify: `deck-page-parser.test.ts` with `test/fixtures/ligamagic-deck-companion.html`.
- [x] 3.6 Compare `data-lc-name` without accents; keep the visible accents. Verify: `deck-page-parser.test.ts`.
- [x] 3.7 Keep the editor's commander/partner order and their printings on save. Verify: `editor-form.test.ts`, `save-handoff.test.ts`.

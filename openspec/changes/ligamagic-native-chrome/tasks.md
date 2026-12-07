# Tasks

## 1. Page integration

- [x] 1.1 Replace the full-viewport overlay with an in-flow host after `body > main`, hiding LigaMagic's content in place and raising `#main-header` while shown (design Decisions 1–2, `page-chrome.ts`). Verify: `deckbuilder-host.test.ts` covers placement, hiding only `main`, later dialogs staying visible and the no-`main` fallback; `verify-load.mjs` checks the header stays on top, the account dropdown opens over the deckbuilder and the page keeps scrolling.
- [x] 1.2 Leave LigaMagic's header untouched (design Decision 3; the "Deckbuilder Enhancer" label beside the logo was tried and removed). Verify: unit test and `verify-load.mjs` find no "Deckbuilder Enhancer" in `#main-header`.
- [x] 1.3 Rename the floating open button to "Deckbuilder Enhancer". Verify: `content-script.test.ts` and `verify-in-page-lifecycle.mjs`.

## 2. Deck bar and deck menu

- [x] 2.1 Add `lib/ligamagic/deck-header.ts` (format, name, menu) with tests on the own-deck fixture (design Decisions 4–5).
- [x] 2.2 Replace the deckbuilder's orange header with the deck bar and `DeckMenu`, which activates LigaMagic's own elements (design Decisions 4 and 6). Verify: `DeckbuilderRoot.test.tsx` checks entries and activation; `verify-load.mjs` opens "Simular Mão" from the menu and finds LigaMagic's dialog topmost.

## 3. Format and export

- [x] 3.1 Remove the format select and `format-storage`; legality follows the deck's saved format, falling back to Commander 500 with a note. Verify: unit tests for Commander 500 vs Duel and the fallback; `verify-legality.mjs` loads one page per format.
- [x] 3.2 Remove `ExportMenu`, clipboard/download helpers, the two export generators, `verify-export.mjs`, and the design-system export and preview. Verify: `npm run typecheck`, `npm test`; no `c500-export` left in the UI.

## 4. Harness, demo and docs

- [x] 4.1 Serve fragment fixtures inside `ligaMagicShell` with stubbed deck-menu handlers (design Decision 8). Verify: every `scripts/verify-*.mjs` passes.
- [x] 4.2 Demo: title "Deckbuilder Enhancer", static format label, no export; rebuild `docs/`.
- [x] 4.3 Update READMEs and `design-system/docs/visual-identity.md`.

## 5. Deck pages only, one bar, Moxfield layout

- [x] 5.1 Match `view=dks/deck` exactly; drop collection pages, `pageKind` and the collection parser (design Decision 9). Verify: `page-detection.test.ts` (deck list and collection inactive); `verify-load.mjs` finds nothing injected and no `ui.js` on `dks/decks`, a collection page and an unrelated page.
- [x] 5.2 Merge the toolbar into one sticky deck bar and remove the footer (Decisions 10 and 12). Verify: `DeckbuilderRoot.test.tsx` (one bar with numbers and view controls, no footer); `verify-load.mjs` (one sticky bar, no footer).
- [x] 5.3 Add `DeckColumns` and `CardPreview`: side preview at 251×350 with the charts beneath, Comandante and Companheiro on top of the deck list, Maybeboard below Main Deck; `hero` → `compact` (Decision 11). Verify: `ZoneSection.test.tsx`, `CardVisualTile.test.tsx`, `DeckbuilderRoot.test.tsx` (order, default and hovered preview); `verify-load.mjs` measures the preview, chart and zone positions and hovers a card; `verify-drag.mjs` and `verify-zone-collapse.mjs` still drop on Companheiro.
- [x] 5.4 Demo on `DeckColumns` with the same deck bar; rebuild `docs/`; update READMEs and `visual-identity.md`.

- [x] 5.5 Review round (design Decision 13): commander groups inside Main Deck (hidden while empty), multi-column groups, plural titles with a rule, no rail, charts in one card, universal filter and toolbar, fixed footer with validity and "Ver página original", search placeholder, presence and width, "Salvar". Verify: `ZoneSection.test.tsx`, `CardSearch.test.tsx`, `DeckbuilderRoot.test.tsx`; `verify-load.mjs` (bar, toolbar, footer, groups, columns), `verify-drag.mjs` (drop on Maybeboard and on the Comandante group), `verify-zone-collapse.mjs`, `verify-mana-cost-and-filter.mjs` (universal filter), `verify-save.mjs` ("Salvar").
- [x] 5.6 Keep drop targets right when the page scrolls mid-drag (`RemeasureOnScroll`, design Decision 13). Verify: `verify-drag-scroll.mjs` (wheel during a drag; the zone under the pointer highlights and receives the drop).
- [x] 5.7 Feedback with the pointer on another card mid-drag: the target zone highlights; another group of the same zone shows "não muda de grupo" (design Decision 13). Verify: `resolve-drop.test.ts` (`dropFeedback`), `verify-drag.mjs`.
- [x] 5.8 Onto a card of its own group in another zone: a line marks the spot (first an opened slot, replaced because it flickered: it pushed the card out from under the pointer) and the drop lands there (design Decision 13). Verify: `resolve-drop.test.ts` (placement, gap, `isInsertAfter`), `verify-drag.mjs` (Maybeboard → before Birds of Paradise).

## 6. Integration check

- [ ] 6.1 Run `openspec validate ligamagic-native-chrome --strict` (CLI not installed locally).
- [ ] 6.2 Maintainer check on the real site with the unpacked build: header search, account, notifications, messages, cart and main menu work with the deckbuilder shown; every deck-menu entry (including "Imprimir" and "Preço Original", absent from the fixture) does what it does on LigaMagic; a deck saved as Duel Commander 500 is checked as Duel; the side preview, sticky bar, toolbar, footer and layout read well on a real deck; `?view=dks/decks` shows nothing.

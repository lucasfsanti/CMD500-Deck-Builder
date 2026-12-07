# Proposal

## Why

With `ligamagic-visual-identity` the deckbuilder looks like LigaMagic, but it still covers the whole page: LigaMagic's own header (search, account, notifications, private messages, cart, main menu) and the deck's "☰" menu are hidden while it is open, and the deckbuilder duplicates things LigaMagic already does (export) or already knows (the deck's format). The maintainer wants the deckbuilder to read as a part of LigaMagic's page, not a layer over it.

## What Changes

- **LigaMagic's header stays:** the deckbuilder no longer covers the viewport. It takes the place of LigaMagic's page content, below LigaMagic's real header, which keeps working exactly as on LigaMagic: search, account, notifications, private messages, cart and the main menu. The page scrolls normally, and LigaMagic's dialogs open over the deckbuilder.
- **No header of its own:** the deckbuilder's own orange header bar goes away, and nothing is added to LigaMagic's header (an earlier iteration put "Deckbuilder Enhancer" beside LigaMagic's logo; the maintainer dropped it).
- **Deck bar with LigaMagic's deck menu:** the top of the deckbuilder becomes a white deck bar, like LigaMagic's deck header: the deck's "☰" menu, its name and saved format, then the deckbuilder's controls (name language, card search, unsaved changes, "Salvar", the former "Salvar no LigaMagic"). The "☰" menu lists LigaMagic's own entries (Comprar, Editar, Copiar, Compartilhar, Simular Mão, Comparar, Exportar ›, Imprimir ›, idioma, Preço Original, Excluir, as the page offers them) and activating one runs LigaMagic's own action.
- **BREAKING: format comes from LigaMagic:** the Commander 500 / Commander 500 Duel select is removed. Legality follows the format the deck is saved with on LigaMagic. A deck saved in another format is checked as Commander 500, and the deck bar says so.
- **BREAKING: export removed:** the deckbuilder's export menu (LigaMagic-import and readable formats, copy and download) is removed in favor of LigaMagic's own "Exportar" in the deck menu.
- **Open button renamed:** the floating button over LigaMagic's page reads "Deckbuilder Enhancer" instead of "Abrir LigaMagic Deckbuilder Enhancer".
- **BREAKING: deck pages only:** the extension runs only on `?view=dks/deck` pages. LigaMagic's deck list (`?view=dks/decks`, which the old prefix match caught) and collection pages get nothing.
- **One sticky bar, a toolbar, a footer:** the deck bar (menu, name, card search, "Salvar") is the only sticky bar. Below it, a toolbar that scrolls with the page holds one name filter for the whole deck (replacing the per-zone filters) and the view, grouping, sort and language controls. The budget, card count and legality move to a footer fixed to the bottom of the viewport, with "Ver página original" at its right end.
- **Moxfield-style layout:** a side column shows the card under the pointer at Moxfield's preview size (251×350), with the charts beneath it. The three charts share one compact card. The deck list shows the Main Deck card, whose first groups are Comandante and Companheiro (each only while it holds a card), then Maybeboard. The two commander zones stay separate zones with separate data (LigaMagic's fields) and drop targets; the Commander hero block, its name caption and the floating 312×445 preview at the pointer go. Card groups flow in columns that fill the card's width, type group titles are plural with a rule below, and rows lose the color-identity stripe.
- **Card search:** the field reads "Procure e adicione cartas ao deck", is wider, and each result says how many copies the deck already holds in each zone.
- **No footer:** the deckbuilder's footer (credit link and version) is removed, in the demo too.

## Non-goals

- Restyling or reimplementing LigaMagic's header or deck menu. Both are LigaMagic's own: the header is left untouched, and menu entries activate the page's own elements.
- The GitHub Pages demo, which has no LigaMagic page around it: it keeps its own orange bar, titled "Deckbuilder Enhancer", with no LigaMagic logo, standing in for LigaMagic's header above the same deck bar and layout.

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `in-page-deckbuilder`: the deckbuilder replaces LigaMagic's page content below LigaMagic's live header instead of covering the viewport; LigaMagic's header, deck menu and dialogs stay available; the open button is renamed.
- `ui-visual-identity` (added by `ligamagic-visual-identity`): the header requirement now describes the deck bar under LigaMagic's unchanged header; the floating-toggle requirement uses the new button name.
- `format-legality`: format selection is replaced by the deck's saved LigaMagic format.
- `deck-export`: all requirements removed.
- `card-search`: shows the deck's copies of each result; new placeholder.
- `card-search`, `localization`: references to the removed export dropped; the product name is exempt from the pt-BR rule as a proper name; card search no longer mentions collection pages.
- `deck-page-capture`: activation limited to `view=dks/deck`.
- `card-visual-view`: the view toggle covers the commander zones; the hero caption and the floating hover preview are replaced by the side card preview.
- `deck-organizer`: new two-column layout with the commander groups inside Main Deck; column layout and plural group titles; a universal filter and toolbar replace the per-zone filters; a fixed footer with the deck's validity; collapse covers the two zone cards.
- `ligamagic-deck-save`: the save control reads "Salvar".

## Impact

- `extension/src/content/deckbuilder-host.ts`, new `page-chrome.ts`: in-flow host after `body > main`, content hidden in place.
- `extension/src/content/open-button.ts`: label.
- New `extension/src/lib/ligamagic/deck-header.ts` (format, name, menu) and `extension/src/ui/components/DeckMenu.tsx`.
- `extension/src/deckbuilder/DeckbuilderRoot.tsx`, `ui-entry.tsx`, `use-deck.ts`: deck bar, format from the page, no per-deck format storage.
- Removed: `ExportMenu.tsx`, `lib/export/clipboard*`, `lib/export/download*`, the two export generators (`formatLine` stays, the save hand-off uses it), `lib/deck/format-storage*`, `scripts/verify-export.mjs`, the design-system export and preview of `ExportMenu`.
- `extension/scripts/lib/fixture-harness.mjs`: fragment fixtures are served inside a reduced LigaMagic page layout.
- `extension/src/demo/*`: title, static format label, no export.
- `extension/src/content/page-detection.ts`, `content-script.ts`, `deckbuilder-contract.ts`, `ui-entry.tsx`: deck pages only, no page kind; `lib/capture/collection-page-parser*` removed.
- New `extension/src/ui/components/DeckColumns.tsx` (shared by the extension and the demo) and `CardPreview.tsx`; `ZoneSection`'s `hero` becomes `compact`; `CardVisualTile` loses its hero size; `CardRow`/`CardVisualTile` report hover.
- New `DeckToolbar.tsx`, `DeckFooter.tsx`, `charts/DeckCharts.tsx`; `ZoneSection` takes `leadGroups` (replacing `compact`) and loses its filter; `CardSearch` shows deck presence; `TYPE_GROUP_LABELS` in `group-sort.ts`; the color rail (`manaRailForColorIdentity`) removed.
- `extension/src/ui/panel.css`: sticky single bar, toolbar, fixed footer, two-column grid, multi-column groups, preview; ledger-tape, hero, rail and the old credit-footer rules removed.
- Depends on `ligamagic-visual-identity`: archive that change first.

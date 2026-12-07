# Design

## Context

`ligamagic-visual-identity` made the deckbuilder look like LigaMagic, but `in-page-deckbuilder` still renders it as a fixed, full-viewport overlay at the maximum z-index. That hides LigaMagic's header and deck menu, and anything LigaMagic opens (its dialogs) ends up under the overlay.

Recorded from LigaMagic's live deck page (2026-12-06):
- `body` children: `header#main-header` (103px: a 62px bar with logo, search, account, notifications, messages and cart, then a 41px main menu), `div#header-filters`, `main.main.container` (the page content, including `#deck-header`), `footer.main-footer`, then scripts and overlays.
- The logo is `#main-header .l-header-logo` (absolutely positioned, 100×36px). Main-menu links are Open Sans 13px, weight 500, white.
- The deck menu is `#deck-header .menu-opcoes`: `div`s with inline `onclick` handlers (`viewdeck.buy`, `viewdeck.share`, `simulation.openModal`, `viewdeck.export`, `dkvisual.exportCommander`, `viewdeck.language`…) and `a` links (some `target="_blank"`), with "Exportar" and "Imprimir" as `.sub` entries holding a `.menu_sub` list.
- Dialogs are jquery-modal: a `.jquery-modal.blocker` appended to `body`, `position: fixed`, z-index 9999. The page also has `#layerblocker` (fixed, z-index 999) and the cookie banner (z-index 99999991).
- The saved format is `#deck-header .format a`, linking to `?view=dks/decks&filtro_formato=<id>`: 35 is Commander 500, 31 is Duel Commander 500 (ids from the editor's `deck_formato` select).

## Goals / Non-Goals

**Goals:** LigaMagic's header, deck menu and dialogs work exactly as on LigaMagic while the deckbuilder is shown; format follows LigaMagic; no duplicate export.

**Non-Goals:** reimplementing any LigaMagic control; changing the deckbuilder's own features beyond removing export and the format select.

## Decisions

### 1. In-flow host instead of an overlay
The host is inserted right after `body > main` (before the footer) as `position: relative; z-index: 1`, and shown with `display: block`. No z-index is high enough to sit over LigaMagic's content yet below all of its overlays (999, 9999, 99999991), so the deckbuilder leaves the overlay game: it takes the content's place in the flow. The page scrolls normally, so `<html>` overflow is no longer touched. The host's own stacking context (`z-index: 1`) keeps its sticky and fixed parts below LigaMagic's header (z-index 2) and dialogs, and above LigaMagic's page footer (`position: relative`, z-index auto), which follows the host and would otherwise paint over the fixed footer.

### 2. LigaMagic's content hidden in place
On show, every `body > main` gets `data-lmde-hidden`, which a document stylesheet turns into `position: absolute; height: 0; overflow: hidden; visibility: hidden`. The content stays in the DOM and keeps its width, so capture keeps working and charts LigaMagic draws there still lay out correctly; "Ver página original" removes the attribute. Only elements present at show time are marked, so dialogs appended later stay visible. A page without `body > main` (the reduced test fixtures before the harness shell, or a future layout change) falls back to hiding every in-flow `body` child except the header and the host. While shown, `#main-header` gets `position: relative` (it already declares z-index 2), so its dropdowns open over the deckbuilder.

### 3. LigaMagic's header left untouched
Nothing is added to `#main-header`. A first iteration appended a "Deckbuilder Enhancer" label beside LigaMagic's logo, in the header menu's font; the maintainer removed it after trying it on the real site. The only header change while shown is `position: relative` from Decision 2, which keeps its dropdowns above the deckbuilder.

### 4. Deck menu by delegation
`readDeckMenu` reads `#deck-header .menu-opcoes` on each open (labels can change, entries vary with ownership) into entries holding the page's own element; `.sub` entries become groups with children. `DeckMenu` shows them in the deck bar and activates an entry with `element.click()`, a real DOM click, so inline handlers run in the page and links open (new tabs included, within the click's user activation). Dialogs open over the deckbuilder thanks to Decisions 1–2. The deckbuilder never re-implements an entry.

### 5. Format from the deck
`readDeckFormat` maps `filtro_formato` 35/31 (or the label) to `commander500`/`commander500Duel`. A deck in another format keeps its label and is checked as Commander 500, flagged "· regras do Commander 500". A deck page with no format uses Commander 500. `format-storage` and its keys are dropped: an old stored choice is ignored.

### 6. Deck bar replaces the orange header
The deckbuilder's first row becomes `.lmde-deckbar`: white with a hairline, LigaMagic deck-header style, holding the menu, the name (bold) over the format, and the existing controls restyled for white. The `h1` "Deckbuilder Enhancer" stays for assistive technology but is visually hidden. The demo keeps `.lmde-tab__header` (orange) because it has no LigaMagic header.

### 7. Export removed
`ExportMenu`, clipboard and download helpers, and the two decklist generators go. `formatLine` stays for the save hand-off to LigaMagic's editor.

### 8. Test harness shell
`fixture-harness.mjs` serves fragment fixtures inside `ligaMagicShell`: an orange `#main-header` with logo slot, search, an account dropdown and main menu; `main`; footer; and stubbed `viewdeck`/`simulation` handlers whose dialogs are fixed `.jquery-modal.blocker` at z-index 9999. The verify scripts check the header stays on top and unchanged, its dropdown opens over the deckbuilder, and a deck-menu dialog is topmost.

### 9. Deck pages only
`detectLigaMagicPage` matches `view === "dks/deck"` exactly. The old `startsWith("dks/deck")` also matched the deck list `dks/decks`. Collection pages are dropped with it: the maintainer wants the extension only on deck pages, and the collection parser was never checked against a real (logged-in) collection page. The `pageKind` field leaves the mount contract; the editor kind stays for the save hand-off. The manifest still matches all of LigaMagic, since `content_scripts` match patterns can't express a query parameter; the content script returns early elsewhere and `ui.js` is never loaded there.

### 10. One sticky bar
The toolbar (`.lmde-tab__ledger-tape`) merges into `.lmde-deckbar`: menu, name/format, budget, count, legality, view, grouping, sort, resync, PT/EN, search, save state, save; wrapping on narrow windows. The bar takes over the tape's sticky role (`top: 0`, `z-index: 10`, inside the host's own stacking context, so LigaMagic's dialogs stay above). The numbers and view controls appear only once the deck is read, as before.

### 11. Moxfield layout in a shared component
Measured on Moxfield's deck view: a 272px side column (251px image + 21px gutter), image 251×350 with a 4.75%/3.5% corner radius, sticky; the commander first in the deck list. `DeckColumns` renders that grid for both `DeckbuilderRoot` and the demo, so the two stop duplicating the layout. It owns the hovered card id (the latest copy of the card is looked up on each render, so enrichment and price edits show; a card that leaves the deck falls back to the Comandante). `CardRow` and `CardVisualTile` take an `onHover` callback; with it, `CardRow` drops its floating preview. `ZoneSection`'s `hero` (forced Visual, hero tiles, caption) becomes `compact` (no group labels, slim dashed hint when empty) and follows the view toggle; Comandante keeps no removal control. Maybeboard gets the multi-column list, now that it is full width. The side column is sticky under the bar (`--lmde-bar-height`); when it is taller than the viewport it scrolls with the page near the end of the list.

### 12. Footer removed
The credit/version footer goes from the extension and the demo, with `getExtensionVersion`.

### 13. Commander groups, universal filter, toolbar and footer
After the maintainer's review of the real site:
- `ZoneSection` takes `leadGroups` (zone, cards, error, removable) and renders each non-empty one as the first group of the Main Deck card, with its own `useDroppable({ id: zone })`. dnd-kit's `pointerWithin` resolves the innermost droppable, so a drop on the Comandante group is a move into Comandante. An empty Comandante or Companheiro renders nothing; it is filled through "Mover para…" (the card context menu). `compact` and the commander row above the deck list go.
- List view uses CSS multi-column (`column-width: 300px`, wide enough for most card names) over the groups. A group may continue in the next column, which is how Moxfield fills the width; the title stays with its first card (`break-after: avoid-column`), and a card never splits.
- Type group titles use the plural `TYPE_GROUP_LABELS`; the charts keep the singular `TYPE_DISPLAY_LABELS`. Each title gets a bottom rule. The color-identity rail on rows and tiles goes, and the hover-only removal "×" becomes an always-visible "⋮" button (`CardMenuButton`) that opens the card's context menu below itself; it stops pointerdown, so it never starts a drag, and it shows on the Comandante too, whose menu has moves only. Removal is the menu's "Excluir" item.
- The per-zone filters become one `filterText` in `DeckColumns`, applied to every zone; the charts and the footer numbers use the whole deck.
- `DeckToolbar` (filter, view, grouping, sort, resync, PT/EN) sits between the deck bar and the deck and scrolls with the page. The deck bar keeps the menu, name, search, save state and "Salvar".
- `DeckFooter` is fixed at the bottom of the viewport (`--lmde-footer-height`, padding at the end of the deckbuilder) with the two gauges, the legality summary and "Ver página original", which keeps its bottom-right spot and is no longer fixed itself.
- The three charts share one compact card with 12px titles.
- Now that the page scrolls, a drag can outlive a scroll (mouse wheel mid-drag). dnd-kit re-measures drop targets on scroll events from the scrolling containers it finds by walking up `parentNode`, a walk that stops at the shadow root and never reaches the page's scroll, so the targets stayed where they were before the scroll and the highlight, gap preview and drop landed on the wrong zone. `RemeasureOnScroll`, inside each `DndContext`, listens for any scroll (capture) while a card is dragged and calls `measureDroppableContainers([])` once per frame. Verify: `verify-drag-scroll.mjs`.
- Mid-drag feedback over a card: dnd-kit's `over` is then the card, not the zone, so the zone's `isOver` stayed false. `dropFeedback` (in `resolve-drop.ts`, beside `resolveDragOutcome`) maps the dragged and hovered cards to a move (highlight that zone or lead group), a blocked drop (another group of the same zone: `.lmde-group--blocked` with "não muda de grupo"), or nothing; `ZoneSection` reads `active`/`over` from `useDndContext`. Over a card of its own group in another zone, the move carries a gap: dnd-kit's sortable only shifts items of the active card's own `SortableContext`, so `CardGroup` marks that card with an insertion line (`.lmde-insert-mark--before`/`--after`: a line above or below a row, left or right of a tile, drawn as a pseudo-element without moving anything) instead. An empty slot was tried first and dropped: opening it pushed the target card out from under the pointer, so `over` became the slot's space, the slot closed, the card came back, and the list flickered (`isInsertAfter` compares the lifted card's center with the target's), and `resolveDragOutcome` returns the move with a `place` — the target group's order with the card at the slot — that the roots apply with `reorderWithinGroup` right after the move. Droppable rects are not re-measured for the slot, so the pointer stays on the same target while it is open. Verify: `resolve-drop.test.ts`, `verify-drag.mjs`.
- Every deck bar and toolbar control (search, filter, selects, toggles, "Salvar") is `--lmde-control-height` (32px) tall; "Salvar" stays orange when there is nothing to save.
- `CardSearch` takes the deck's cards and shows, per result, "N× no <zona>" for each zone holding it, matched by English or Portuguese name.

## Risks / Trade-offs

- [LigaMagic changes its layout (no `body > main`, other logo class)] → The fallback hides in-flow body children. Capture is unaffected.
- [A menu entry depends on LigaMagic's own menu being open] → Entries are inline handlers and links that don't read menu state in the recorded page; anything that does would still run, just without the original menu's visual state.
- [Hidden content with `position: absolute` may still affect a page script measuring heights] → Width is kept; heights read 0 while hidden, as for any collapsed panel, and are restored on "Ver página original".
- [Users who relied on the export menu or on switching format locally] → Called out as breaking. LigaMagic's "Exportar" covers export; the format is changed in LigaMagic's editor and followed on reload.
- [The page scrolls now, so a scroll closes the card context menu] → Intended; the menu reopens on the next right-click.

- [Collection pages lose the deckbuilder] → Asked for by the maintainer; the collection parser was unverified.
- [An empty Comandante or Companheiro has no drop target] → Asked for by the maintainer; "Mover para…" fills them. A deck without a commander is rare on a Commander 500 deck page.
- [The charts card can run under the footer on short windows] → The side column is sticky and scrolls with the page near the end of the list; the footer keeps the totals visible anyway.
- [The commander's art is no longer always on screen] → It is the side preview's default until a card is hovered, and stays one hover away.

## Migration Plan

Archive `ligamagic-visual-identity` first, then this change: its `ui-visual-identity` and `in-page-deckbuilder` deltas modify requirements as that change leaves them. Old `deck-format:<id>` keys in `chrome.storage.local` are left in place and ignored.

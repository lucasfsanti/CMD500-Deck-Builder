# Design

## Context

See proposal.md, "Why". Today's styling has three properties that shape this design:

- All styling lives in `extension/src/ui/panel.css`, injected as text, through `--lmde-*` custom properties. Dark is the default, light is defined twice (`@media (prefers-color-scheme: light)` and `[data-theme="light"]`), and every pair is checked at 4.5:1. Components read only tokens, never literal colors. `design-system/` re-exports the real components and imports the real `panel.css`, and `design-system/docs/night-ledger.md` documents the identity.
- After `in-page-deckbuilder-and-card-search`, the UI lives in a shadow root on LigaMagic's page, and `:root` is rewritten to `:host`.
- LigaMagic's styles, read from the maintainer's saved editor page (2026-12-03, `template-package-v99-min.css` and `template-decks-v36-min.css`):
  - **Fonts:** Open Sans everywhere, loaded by the page from Google Fonts.
  - **Primary color:** `--color-primary:#ff5a00`, `--color-secondary:#f05500`, `--color-tertiary:#e65100`, hover `#e45000`.
  - **Greens:** `--color-btn-verde:#22b14c`, hover `#137430`.
  - **Errors:** red `#dc3545`.
  - **Neutrals:** text `#212529` / `#333`, soft text `#6c757d`, surfaces `#fff`, `#f7f7f7`, `#f0f0f0`; borders `#ced4da`, `#dee2e6`, `#e7e7e7`.
  - **Shape:** radii of `.25rem`/`4px` for controls and `8px` for cards; Bootstrap-style focus rings `0 0 0 .2rem rgb(... / .5)`.
  - **Deck page details:** bold black section headers, `.9em` body size on deck pages, rows separated by `#f0f0f0`.
  - **Themes:** no dark theme.

Measured contrast against white: `#ff5a00` 3.13:1, `#e45000` 3.86:1, `#c74600` 4.88:1, `#22b14c` 2.81:1, `#137430` 5.88:1, `#dc3545` 4.53:1, `#6c757d` 4.69:1 (4.38:1 on `#f7f7f7`).

## Goals / Non-Goals

**Goals:**
- Change the look mostly in `panel.css`, keeping the `--lmde-*` token names so components don't need rewriting.
- Make the contrast floor a test, not a convention.

**Non-Goals:**
- Copying LigaMagic CSS rules or assets. Only values are taken: colors, the font family name, radii, sizes.
- Layout changes. Spacing changes only where component proportions need them.

## Decisions

### 1. One light token set; dark and duplicate light blocks deleted
`:host` defines a single set. Proposed values, final values to be settled by the contrast test:
- `--lmde-bg: #ffffff`, `--lmde-bg-raised: #f7f7f7`, `--lmde-line: #dee2e6`
- `--lmde-text: #212529`, `--lmde-text-soft: #5f666d` (LigaMagic's `#6c757d` darkened slightly so it holds 4.5:1 on `#f7f7f7`)
- New `--lmde-primary: #ff5a00` (header bar, large text, focus rings, active indicators, gauge fills)
- New `--lmde-primary-strong: #c74600` (small-text links and small-label orange buttons), hover `#b84100`
- `--lmde-status-good: #137430` (text) and `--lmde-status-good-fill: #22b14c` (non-text fills)
- `--lmde-status-bad: #dc3545`
- `--lmde-status-*-soft` low-alpha tints recomputed on white.

The `prefers-color-scheme` media block and `[data-theme]` selectors are removed.

*Alternative:* using `#ff5a00` everywhere, as LigaMagic does. Rejected because white small text on it is 3.13:1, below the design system's floor. The darker shade keeps the hue family, so it still reads as LigaMagic orange.

### 2. Budget and legality status keep their good/bad pairing, now on LigaMagic's green and red
The Night Ledger rule ("green = good, rust = bad, reuse the pair") stays, with LigaMagic's green and red. Mana-identity colors are decoupled from status this time, because LigaMagic's saturated status green/red would make the green and red mana rails look like warnings. `--lmde-mana-g` and `--lmde-mana-r` become their own muted-but-light-canvas-legible hues.

### 3. Mana and chart palette retuned for white, validated with the dataviz skill
All of these are retuned for a white canvas: `--lmde-mana-w/u/b/r/g/gold/c/land` and `--lmde-price`. `--lmde-mana-w` especially needs it, since cream on white is invisible: it gets a darker warm neutral rail with a hairline keyline. The `dataviz` skill's palette validator is run on the eight chart buckets to check pairwise distinguishability, including for color-vision deficiencies, and 3:1 against white for non-text marks.

### 4. Typeface: inherit the page's Open Sans, never load it
`font-family: "Open Sans", -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`, plus `font-variant-numeric: tabular-nums` on numeric cells. The tabular monospace stack is dropped. `@font-face` rules registered by the document apply inside shadow trees, so the Open Sans LigaMagic already loads renders in the deckbuilder without the extension fetching anything. That keeps the "no data transmitted" privacy statement true. The static `docs/` demo falls back to the system stack unless it links the font itself, which is a demo-only decision.

### 5. Component restyle in `panel.css`, guided by LigaMagic's proportions
- **Buttons:** radius `.25rem`, 600 weight. Primary is filled `--lmde-primary-strong` with white text, secondary is white with a `#ced4da` border, and the destructive variant uses the bad color.
- **Inputs and selects:** `#ced4da` border, `.25rem` radius, and on focus a primary border plus a `0 0 0 .2rem` primary ring at 50% alpha.
- **Zone headers:** bold `--lmde-text` on white with a hairline below, as on LigaMagic's deck page.
- **Card rows:** `#f0f0f0`-family separators, and a hover background `#f7f7f7`.
- **Tiles:** `8px` radius, `--lmde-line` border, no heavy shadow.
- **Menus and popovers:** white with a soft shadow.

The color rail stays on rows and tiles.

### 6. Header: orange bar with the title, no logo
The in-page header uses `--lmde-primary` as background. Its `h1` is the visible title, "LigaMagic Deckbuilder Enhancer", in white bold at 20px, which passes 3:1 as large text. The header has no logo mark: the maintainer dropped the white-badge LigaMagic Deckbuilder Enhancer mark after the first review. Small controls in the bar use `--lmde-primary-strong` text on white chips to keep 4.5:1. LigaMagic's logo and icons are never used.

### 7. Theme code removal
The following are deleted: the theme toggle button, `use-theme-preference` and its test, the `data-theme` attribute, and the stored theme key. The key is removed once with `chrome.storage.local.remove` on load. The README and `localization`/`card-name-language` copy that mentions the theme are updated.

### 8. Contrast test over the real stylesheet
`src/ui/contrast.test.ts` parses `:host` tokens from `panel.css`. It asserts the declared text/background pairs (text, text-soft and status text on bg and bg-raised; white on primary-strong and on status-bad) at 4.5:1 or above, and the non-text pairs (rail, chart and fill colors on bg) at 3:1 or above. Any future token tweak that breaks the floor fails CI.

### 9. Design-system docs and assets
`night-ledger.md` is rewritten as the new identity doc. The concept becomes "native to LigaMagic, branded LigaMagic Deckbuilder Enhancer", and the doc records the token table, the contrast rationale for the two orange shades, and the light-only decision. The design-system bundle needs no code change, since it imports the real `panel.css`. Re-syncing to claude.ai/design is a maintainer step because it publishes outside the repo. The README banner, store screenshots and Brand Guidelines PDF screenshots are re-captured from the new UI.

### 10. Floating view toggle in one spot
"Ver página original" moves out of the header into a `position: fixed` pill at `right: 20px; bottom: 20px`, the exact spot of the "Abrir LigaMagic Deckbuilder Enhancer" button that `content/open-button.ts` shows over LigaMagic's page. Switching views then never moves the control. Both use white text on `--lmde-primary-strong` (4.88:1), `--lmde-primary-hover` on hover and the orange focus ring. `open-button.ts` lives in its own shadow root without `panel.css`, so it inlines those values.

### 11. Right-click card menu
`CardContextMenu` is owned by `DeckbuilderRoot` (one open menu at a time) and opened through an `onContextMenu` handler threaded from `ZoneSection` to `CardRow`/`CardVisualTile`. It lists `ZONES` minus the card's zone, then "Remover do deck" unless the card is in `comandante`, matching deck-organizer's "Explicit card removal" rule. Moves go through the same `moveCard` path as drag-and-drop, so zone errors and auto-expanding a collapsed zone behave the same. dnd-kit's pointer sensor only reacts to the primary button, so a right-click never starts a drag. The menu is `position: fixed` and clamped inside the viewport, sits above the hover preview, follows the ARIA menu pattern (focus on the first item, arrows, Home/End, Escape/Tab close) and opens at the card when triggered from the keyboard, which reports no pointer position.

## Risks / Trade-offs

- [Two oranges look slightly off from LigaMagic's exact `#ff5a00` on small buttons] → Same hue family, and the header and accents use the exact color. Accessibility wins over pixel parity.
- [Open Sans missing (for example if LigaMagic stops loading it)] → The system stack fallback, which is today's look in type.
- [LigaMagic restyles its site] → Values are copied rather than linked, so the deckbuilder won't break. It may drift visually and can be re-aligned in a follow-up.
- [The floating "Ver página original" can cover the bottom-right of the content] → Only the last few pixels of the analytics column or the footer at the end of the scroll, and the footer's text is centered.
- [Users who liked dark mode lose it] → Called out as breaking in the release notes. It was the maintainer's explicit choice to match the site.
- [`panel-theming` was last reworded by `in-page-deckbuilder-and-card-search`, now archived] → This change's REMOVED headers match the requirement names in `openspec/specs/panel-theming/spec.md` as they stand.

## Migration Plan

`in-page-deckbuilder-and-card-search` is archived, so this change can be implemented now. Ship it in the same release as the in-page deckbuilder or the next one. Rollback means reinstalling the previous build, and the cleared theme key is simply re-created by the old version.

# Proposal

## Why

With `in-page-deckbuilder-and-card-search`, the deckbuilder renders directly on LigaMagic's deck page and hands off to LigaMagic's own editor to save. Its current "Night Ledger" look clashes with the site it now sits on: a dark canvas, desaturated accents and system fonts. LigaMagic itself uses a white canvas, light gray surfaces, its orange as primary color, green action buttons and Open Sans. Switching between the deckbuilder, the original page and the editor feels like jumping between two products. Adopting LigaMagic's visual language makes the deckbuilder read as part of the page the user is already on.

## What Changes

- **Light only:** the deckbuilder renders in a single light theme derived from LigaMagic's own palette: white canvas, `#f7f7f7`-family surfaces, `#dee2e6`-family hairlines, `#212529`/`#333` text, LigaMagic orange `#ff5a00` as primary accent, its green for positive actions and status, and its red for errors.
- **BREAKING**: The dark theme, the light/dark toggle and the stored theme preference are removed.
- **Typography:** text uses LigaMagic's typeface, Open Sans, with tabular numerals for prices and totals, falling back to the current system stack when Open Sans isn't available.
- **Components:** buttons, inputs, selects, menus, zone headers, card rows, tiles and gauges are restyled to match LigaMagic's components (corner radii, borders, focus rings, header weights, row separators). Their behavior is unchanged.
- **Header:** the deckbuilder header becomes an orange bar in the style of LigaMagic's site header, titled "LigaMagic Deckbuilder Enhancer" with no logo mark. No LigaMagic logo or asset is used, and the existing non-affiliation stance stays.
- **View toggle:** "Ver página original" leaves the header and becomes a floating button in the bottom-right corner, the same spot as "Abrir LigaMagic Deckbuilder Enhancer". Both buttons share the new palette (white on the darker orange).
- **Card menu:** right-clicking a card opens a menu to move it to any other zone or remove it (no removal for the primary Comandante).
- **Signature elements:** the color rail on card rows and tiles, and the mana-identity colors in charts, stay. Their hues are retuned to read on a white canvas.
- **Contrast:** every text/background token pair keeps the design system's 4.5:1 minimum. Where LigaMagic's exact color fails that for small text, a darker shade of the same hue is used for text and small-text buttons, and the exact color for large text and non-text accents.
- **Design system:** the design-system documentation ("Night Ledger") and its design-tool package are updated to the new identity. Promotional screenshots that show the old dark UI are listed for re-capture.

## Non-goals

- Using LigaMagic's logo, icons, illustrations or stylesheets. Only colors, the typeface choice and component proportions are matched; no LigaMagic file is bundled or hotlinked beyond the mana-symbol images already used.
- Other layout, feature or copy changes beyond the header title, the floating view toggle and the card menu, which the maintainer added to this change after the first implementation review.

## Capabilities

### New Capabilities
- `ui-visual-identity`: The deckbuilder's visual language: LigaMagic-aligned light palette, typeface, component styling, orange titled header, the shared floating view-toggle style, and the contrast rules every color pairing must meet.

### Modified Capabilities
- `panel-theming`: All requirements removed. There is a single light theme, with no toggle and no OS-preference following.
- `in-page-deckbuilder`: "Ver página original" moves from the header to a floating bottom-right button, in the same spot as "Abrir LigaMagic Deckbuilder Enhancer".
- `deck-organizer`: adds a right-click card menu to move a card to another zone or remove it.

## Impact

- `extension/src/ui/panel.css`: token values replaced, dark/light duplication and `prefers-color-scheme` blocks removed, component rules restyled. Token names (`--lmde-*`) are kept, so components need little or no change. New tokens are added for the primary color and its states.
- `extension/src/deckbuilder/use-theme-preference*`, the `themeTarget` wiring in `extension/src/deckbuilder/ui-entry.tsx`/`DeckbuilderRoot.tsx`, the theme toggle in the header, and the theme toggle and demo theme store in `extension/src/demo/DemoRoot.tsx`: removed, and the old stored key is cleared.
- `extension/src/content/deckbuilder-host.test.ts`: its assertion on the `:host([data-theme="light"])` selector is replaced by one on the single light token set.
- `extension/src/ui/components/charts/*`: chart palette retuned for a white canvas.
- `extension/src/content/open-button.ts`: "Abrir LigaMagic Deckbuilder Enhancer" restyled to the new palette.
- `extension/src/ui/components/CardContextMenu.tsx` (new), `CardRow.tsx`, `CardVisualTile.tsx`, `ZoneSection.tsx`, `DeckbuilderRoot.tsx` and `DemoRoot.tsx`: card menu wiring, header title, logo removal and the floating "Ver página original".
- `design-system/docs/night-ledger.md`, `design-system/` bundle and `.design-sync/`: updated to the new identity.
- README banner, store screenshots and `docs/` demo: re-captured or rebuilt.
- Builds on `in-page-deckbuilder-and-card-search` (archived 2026-12-03): it assumes the shadow-root host and in-page header that change introduced.

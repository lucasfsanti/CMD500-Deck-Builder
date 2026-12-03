# Proposal

## Why

With `in-page-deckbuilder-and-card-search`, the deckbuilder renders directly on LigaMagic's deck page and hands off to LigaMagic's own editor to save. Its current "Night Ledger" look clashes with the site it now sits on: a dark canvas, desaturated accents and system fonts. LigaMagic itself uses a white canvas, light gray surfaces, its orange as primary color, green action buttons and Open Sans. Switching between the deckbuilder, the original page and the editor feels like jumping between two products. Adopting LigaMagic's visual language makes the deckbuilder read as part of the page the user is already on.

## What Changes

- **Light only:** the deckbuilder renders in a single light theme derived from LigaMagic's own palette: white canvas, `#f7f7f7`-family surfaces, `#dee2e6`-family hairlines, `#212529`/`#333` text, LigaMagic orange `#ff5a00` as primary accent, its green for positive actions and status, and its red for errors.
- **BREAKING**: The dark theme, the light/dark toggle and the stored theme preference are removed.
- **Typography:** text uses LigaMagic's typeface, Open Sans, with tabular numerals for prices and totals, falling back to the current system stack when Open Sans isn't available.
- **Components:** buttons, inputs, selects, menus, zone headers, card rows, tiles and gauges are restyled to match LigaMagic's components (corner radii, borders, focus rings, header weights, row separators). Their behavior is unchanged.
- **Header:** the deckbuilder header becomes an orange bar in the style of LigaMagic's site header. It carries the CMD500 Deck Builder name and logo, not LigaMagic's, and keeps the existing non-affiliation stance.
- **Signature elements:** the color rail on card rows and tiles, and the mana-identity colors in charts, stay. Their hues are retuned to read on a white canvas.
- **Contrast:** every text/background token pair keeps the design system's 4.5:1 minimum. Where LigaMagic's exact color fails that for small text, a darker shade of the same hue is used for text and small-text buttons, and the exact color for large text and non-text accents.
- **Design system:** the design-system documentation ("Night Ledger") and its design-tool package are updated to the new identity. Promotional screenshots that show the old dark UI are listed for re-capture.

## Non-goals

- Using LigaMagic's logo, icons, illustrations or stylesheets. Only colors, the typeface choice and component proportions are matched; no LigaMagic file is bundled or hotlinked beyond the mana-symbol images already used.
- Changing layout, features or copy.

## Capabilities

### New Capabilities
- `ui-visual-identity`: The deckbuilder's visual language: LigaMagic-aligned light palette, typeface, component styling, CMD500-branded header, and the contrast rules every color pairing must meet.

### Modified Capabilities
- `panel-theming`: All requirements removed. There is a single light theme, with no toggle and no OS-preference following.

## Impact

- `extension/src/ui/panel.css`: token values replaced, dark/light duplication and `prefers-color-scheme` blocks removed, component rules restyled. Token names (`--c500-*`) are kept, so components need little or no change. New tokens are added for the primary color and its states.
- `extension/src/tab/use-theme-preference*` (or its in-page successor) and the theme toggle in the header: removed, and the old stored key is cleared.
- `extension/src/ui/components/charts/*`: chart palette retuned for a white canvas.
- `design-system/docs/night-ledger.md`, `design-system/` bundle and `.design-sync/`: updated to the new identity.
- README banner, store screenshots and `docs/` demo: re-captured or rebuilt.
- Depends on `in-page-deckbuilder-and-card-search`: implement and archive this change after that one. It assumes the shadow-root host and in-page header.

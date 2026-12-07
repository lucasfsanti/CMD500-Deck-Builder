# LigaMagic Deckbuilder Enhancer design system: native to LigaMagic, branded LigaMagic Deckbuilder Enhancer

The design system for LigaMagic Deckbuilder Enhancer, a Chrome extension that turns a
LigaMagic deck page into a Commander 500 / Commander 500 Duel deckbuilding
tool with real-time budget tracking, legality checks, drag-and-drop zone
organization and composition charts.

## Concept

The deckbuilder renders directly on LigaMagic's deck page and hands off to
LigaMagic's own editor to save. To avoid feeling like a jump between two
products, it speaks the site's visual language: a white canvas, light gray
surfaces and hairlines, near-black text, LigaMagic's orange as the primary
accent, its green for positive status and its red for errors, all in Open
Sans.

Only values are matched: colors, the font family name, corner radii and
sizes. No LigaMagic stylesheet, logo, icon or illustration is used.

One signature element carries over from the earlier "Night Ledger"
identity: **the ledger tape**, budget, card count and legality fused into one
strip, now the fixed footer. The color rail on card rows and tiles was
dropped at the maintainer's request; color identity shows in the mana-cost
icons, the "Cor" chart and the color grouping.

## Color tokens

All tokens are CSS custom properties (`--lmde-*`) defined once, on
`:root`/`:host`. There is a single light theme, with no dark variant and no
OS color-scheme following.

| Token | Value | Role |
|---|---|---|
| `--lmde-bg` | `#ffffff` | Page canvas, cards, inputs |
| `--lmde-bg-raised` | `#f7f7f7` | Deck menu, preview placeholder, row hover |
| `--lmde-bg-hover` | `#f0f0f0` | Row separators, chart tracks, button hover |
| `--lmde-line` / `--lmde-line-strong` | `#dee2e6` / `#ced4da` | Hairlines / input and secondary-button borders |
| `--lmde-text` / `--lmde-text-soft` | `#212529` / `#5f666d` | Body text / muted text |
| `--lmde-primary` | `#ff5a00` | LigaMagic orange: header bar, focus ring, large text and non-text accents |
| `--lmde-primary-strong` / `--lmde-primary-hover` | `#c74600` / `#b84100` | Small orange text and small-label orange buttons |
| `--lmde-status-good` / `--lmde-status-good-fill` | `#137430` / `#1a9641` | Positive status text / non-text fills (gauge arc, legality dot) |
| `--lmde-status-bad` | `#c82333` | Errors, over budget, illegal |
| `--lmde-status-warn` | `#b07800` | Legality not yet known |
| `--lmde-status-good-soft` / `--lmde-status-bad-soft` | low-alpha tints | Status backgrounds |
| `--lmde-mana-c/w/u/b/r/g/gold/land` | see `panel.css` | The "Cor" chart |
| `--lmde-price` | `#212529` | Card prices |

Status colors and mana colors are separate on purpose. LigaMagic's
saturated status green and red would make a green or red mana bar read as
a warning, so mana hues are their own muted, white-canvas-legible set.
Status is never shown by color alone; it always comes with text or an icon.

### Two oranges

LigaMagic's exact orange, `#ff5a00`, is only 3.13:1 against white. It is
used where 3:1 is enough: the header bar behind the large bold wordmark,
focus rings, active indicators and fills. Small white labels sit on
`--lmde-primary-strong` (4.88:1), a darker shade of the same hue, so it
still reads as LigaMagic orange.

### Contrast floor

Text reaches 4.5:1 against every surface it sits on. Large text (18.66px
bold or 24px regular) and non-text marks such as chart bars and
gauge arcs reach 3:1. `extension/src/ui/contrast.test.ts` reads the real
token block and fails on any pair below the floor.

### Mana palette

Chart order is Incolor, Branco, Azul, Preto, Vermelho, Verde, Multicolor,
Terrenos. The palette is validated with the `dataviz` skill's palette
validator in that order. Every hue is at least 3:1 on white. Adjacent pairs
are at least 15 ΔE apart for normal vision and at least 8 under
color-vision deficiencies. Colorless is a deliberate gray, since it means
"no color", and the chart's text labels carry its identity.

## Typography

- One face for everything: `"Open Sans", -apple-system, "Segoe UI",
  Roboto, Helvetica, Arial, sans-serif`. LigaMagic's page already loads Open
  Sans, and document `@font-face` rules apply inside the deckbuilder's
  shadow root, so the extension never downloads a font. That keeps the "no
  data transmitted" privacy statement true.
- Prices, totals and counts use `font-variant-numeric: tabular-nums` so
  figures align in columns.
- Section and zone headers are bold near-black with a hairline below, as on
  LigaMagic's deck page.

## Shape language

- Controls (buttons, inputs, selects): `0.25rem` radius, `#ced4da` border.
- Cards, tiles, zones and charts: `8px` radius, hairline
  border, no heavy shadow. Menus and popovers get a soft shadow.
- Focus: a primary-colored border plus a `0 0 0 .2rem` orange ring at low
  alpha, like LigaMagic's own inputs. On the orange header the ring is
  white.
- Drag feedback: the target zone or Comandante/Companheiro group gets a
  light orange tint (over a card of the dragged card's own group there, an
  empty row or tile also opens where it will land, as in a reorder); a group the card can't join (another group of its own
  zone) turns `--lmde-bg-raised` with a dashed outline, its cards at 55%
  opacity and "não muda de grupo" beside its title.
- Card rows: white, separated by `#f0f0f0`, with a `#f7f7f7` hover and an always-visible "⋮" at the right end that opens the card menu.

## Header and deck bar

On LigaMagic's page the deckbuilder has no header bar of its own: it sits
below LigaMagic's real site header, which keeps all its controls and is
left exactly as LigaMagic renders it.

The deckbuilder's first row is the deck bar, styled like LigaMagic's deck
header: white with a hairline below, the "☰" deck menu (LigaMagic's own
entries, on `--lmde-bg-raised` with `--lmde-line` separators), the deck's
name in bold over its saved format in `--lmde-text-soft`, then the card
search (the widest control, "Procure e adicione cartas ao deck"), the save
state and "Salvar", a `--lmde-primary-strong` button with a white label. It
wraps on narrow windows and stays at the top of the viewport while the deck
list scrolls.

Below it, a toolbar that scrolls with the page holds the deck's name filter
and the view, grouping, sort and PT/EN controls as bordered white chips.

A white footer with a hairline above is fixed to the bottom of the viewport:
the budget and card-count gauges and the legality summary on the left,
"Ver página original" on the right.

The GitHub Pages demo, with no LigaMagic header around it, keeps an orange
bar (`--lmde-primary`) titled "Deckbuilder Enhancer" in white bold, above
the same deck bar.

## Layout

After Moxfield's deck view: a 251px side column and the deck list.

- The side column holds the card preview, 251×350 with a card's corner
  radius (`4.75% / 3.5%`), showing the card under the pointer (the
  Comandante until one is hovered), and the Curva de Mana, Cor and Tipo
  charts beneath it, in one compact card with 12px titles. It stays in view
  under the deck bar.
- The deck list shows Main Deck, then Maybeboard, each in a bordered zone
  card. Comandante and Companheiro are Main Deck's first groups, shown only
  while they hold a card.
- In List view the groups flow in 300px columns that fill the card's width;
  a long group continues in the next column. Each group title (plural for
  type groups: "Criaturas", "Terrenos") has a `--lmde-line-strong` rule
  below it.

## Floating toggle

"Ver página original" (at the right end of the deckbuilder's footer) and "Deckbuilder Enhancer" (over
LigaMagic's page) are the same pill in the same bottom-right spot: white
label on `--lmde-primary-strong`, `--lmde-primary-hover` on hover. Switching
views never moves the control.

## Card menu

Right-clicking a card, its "⋮" button (or the keyboard's Menu key /
Shift+F10 on a focused card) opens a menu with "Mover para <zona>" for every other zone and
"Excluir". The primary Comandante gets no removal item, matching its
missing removal control. The menu is white, `--lmde-radius`, with
`--lmde-shadow-menu`; the removal item uses `--lmde-status-bad`.

## Accessibility conventions

- Decorative marks (logo/brand SVGs) are `aria-hidden="true"`. The
  accessible name for a region lives on a real heading, visually hidden
  with the clip pattern when it shouldn't be shown.
- Status color is never the only signal: pair a color with text or an icon.

## Language

The in-app UI is **Portuguese (pt-BR) only**, by deliberate, standing
product decision. Compose new screens and copy in pt-BR, and don't
introduce English UI strings.

## Where the real tokens live

The canonical token definitions ship in this bundle's `styles.css`, which
`@import`s the extension's real `panel.css`. Read that file, not this
summary, before hand-tuning a color.

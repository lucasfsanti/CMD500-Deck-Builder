# Spec Delta

## Purpose

Defines the deckbuilder's visual language so it reads as part of the LigaMagic page it renders on: LigaMagic's light palette, typeface and component proportions, under the extension's own title, with a contrast floor every color pairing must meet.

## ADDED Requirements

### Requirement: Single light theme derived from LigaMagic's palette
The deckbuilder SHALL render in one light theme: a white canvas, light gray raised surfaces, light gray hairlines, near-black text, LigaMagic's orange as the primary accent, LigaMagic's green for positive actions and status, and LigaMagic's red for errors. It SHALL NOT offer a dark theme or change appearance with the OS color-scheme preference.

#### Scenario: OS prefers dark
- **WHEN** the browser's color-scheme preference is dark and the deckbuilder opens
- **THEN** the deckbuilder renders in the light theme

#### Scenario: Primary action
- **WHEN** the deckbuilder shows its primary action, such as "Salvar no LigaMagic"
- **THEN** the action is styled as an orange button in LigaMagic's primary color family

### Requirement: Text uses LigaMagic's typeface
Deckbuilder text SHALL use Open Sans, LigaMagic's typeface, when it is available on the page, and the system sans-serif stack otherwise. Prices, totals and counts SHALL use tabular numerals so figures align in columns. The extension SHALL NOT download the typeface itself.

#### Scenario: Deckbuilder on a LigaMagic page
- **WHEN** the deckbuilder renders on a LigaMagic page that has loaded Open Sans
- **THEN** deckbuilder text renders in Open Sans

#### Scenario: Price column alignment
- **WHEN** a zone lists cards priced R$1,00 and R$118,50
- **THEN** the digits of both prices occupy equal widths, so the column aligns

### Requirement: Controls match LigaMagic's component styling
Buttons, text inputs, selects, menus, zone headers and card rows SHALL follow LigaMagic's component proportions: small corner radii, light gray input borders with a visible focus ring, bold section headers, and light separators between rows. Their behavior SHALL stay unchanged.

#### Scenario: Focused text input
- **WHEN** the user focuses the card search field or a quantity or price field
- **THEN** the field shows a visible focus ring in the primary color family, like LigaMagic's own inputs

### Requirement: Header is titled in LigaMagic's header style
The deckbuilder header SHALL be an orange bar in LigaMagic's header style whose page heading reads "LigaMagic Deckbuilder Enhancer" in white bold. The header SHALL NOT show a logo mark, neither the extension's nor LigaMagic's, and SHALL NOT use any LigaMagic logo, icon or illustration.

#### Scenario: User opens the deckbuilder
- **WHEN** the deckbuilder is shown on a deck page
- **THEN** its header is an orange bar whose heading reads "LigaMagic Deckbuilder Enhancer", with no logo mark

### Requirement: Floating view toggle shares one style
The floating "Ver página original" button inside the deckbuilder and the floating "Abrir LigaMagic Deckbuilder Enhancer" button over LigaMagic's page SHALL share one style from the deckbuilder's palette: a white label on the darker primary orange, a darker shade on hover, and the primary-colored focus ring.

#### Scenario: User switches views
- **WHEN** the user clicks "Ver página original" and the "Abrir LigaMagic Deckbuilder Enhancer" button appears
- **THEN** both buttons have the same colors, shape and typeface

### Requirement: Color identity signals remain distinct
Card rows and tiles SHALL keep their color-identity rail, and charts SHALL keep one distinct color per mana identity plus lands. Mana colors SHALL remain distinguishable from each other and from the status colors on the white canvas.

#### Scenario: Multicolor deck charts
- **WHEN** the color-distribution chart shows white, blue, black, red, green, multicolor, colorless and land buckets
- **THEN** each bucket has its own color, legible against the white canvas

### Requirement: Contrast floor for every color pairing
Every text color SHALL reach at least 4.5:1 contrast against each background it appears on, and large text (at least 18.66px bold or 24px regular) and non-text indicators at least 3:1. Where LigaMagic's exact color misses the floor for small text, a darker shade of the same hue SHALL be used for that text.

#### Scenario: White label on an orange button
- **WHEN** a button has a small white label on an orange background
- **THEN** the orange used reaches at least 4.5:1 against white

#### Scenario: Status never relies on color alone
- **WHEN** the budget is exceeded or a card is illegal
- **THEN** the state is shown with text or an icon in addition to color

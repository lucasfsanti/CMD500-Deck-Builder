# Spec Delta

## MODIFIED Requirements

### Requirement: Header is titled in LigaMagic's header style
On LigaMagic's page, the deckbuilder SHALL NOT draw a header bar of its own and SHALL NOT add anything to LigaMagic's site header, which stays exactly as LigaMagic renders it. The deckbuilder SHALL NOT copy or bundle any LigaMagic logo, icon or illustration. The deckbuilder's first row SHALL be a single deck bar in the style of LigaMagic's deck header, showing the deck menu, the deck's name and its saved format, the card search, the save state and the "Salvar" control. The deck bar SHALL stay visible at the top of the viewport while the deck list scrolls. The deck's numbers (budget, card count, legality) SHALL be in the fixed footer, and the filter and view controls in the toolbar below the deck bar (see `deck-organizer`).

#### Scenario: User opens the deckbuilder
- **WHEN** the deckbuilder is shown on a deck page
- **THEN** LigaMagic's header is shown unchanged above it, and the deckbuilder starts with one deck bar holding the deck menu, the deck's name and format, the card search and "Salvar", followed by the toolbar with the filter and the view, grouping and sort controls

#### Scenario: User scrolls the deck list
- **WHEN** the user scrolls down the Main Deck
- **THEN** the deck bar stays at the top of the viewport and the footer at the bottom

### Requirement: Floating view toggle shares one style
The "Ver página original" button in the deckbuilder's footer and the floating "Deckbuilder Enhancer" button over LigaMagic's page SHALL share one style from the deckbuilder's palette: a white label on the darker primary orange, a darker shade on hover, and the primary-colored focus ring.

#### Scenario: User switches views
- **WHEN** the user clicks "Ver página original" and the "Deckbuilder Enhancer" button appears
- **THEN** both buttons have the same colors, shape and typeface

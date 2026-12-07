# Spec Delta

## MODIFIED Requirements

### Requirement: User can switch between the deckbuilder and the original page
The deckbuilder SHALL provide a floating "Ver página original" button, fixed to the bottom-right corner of the viewport, that hides the deckbuilder and reveals LigaMagic's own page without reloading it. While the original page is shown, a floating "Abrir LigaMagic Deckbuilder Enhancer" button in the same bottom-right position SHALL return to the deckbuilder, so the control never moves when switching. Switching in either direction SHALL keep the deckbuilder's working copy of the deck, including unsaved edits.

#### Scenario: User switches to the original page and back
- **WHEN** the user has made an unsaved edit in the deckbuilder, clicks "Ver página original", then clicks "Abrir LigaMagic Deckbuilder Enhancer"
- **THEN** LigaMagic's page is shown without reloading in between, and on return the deckbuilder shows the deck including the earlier edit

#### Scenario: Both buttons sit in the same spot
- **WHEN** the deckbuilder is shown, and then the original page is shown
- **THEN** "Ver página original" and then "Abrir LigaMagic Deckbuilder Enhancer" appear at the same bottom-right position, and "Ver página original" is not in the header

# Spec Delta

## REMOVED Requirements

### Requirement: Per-deck format selection
**Reason**: The deck's format is set in LigaMagic's editor and saved with the deck; a second, local selection could disagree with it.
**Migration**: Change the format in LigaMagic's editor. Locally stored format choices are ignored. See "Format follows the deck saved on LigaMagic".

## ADDED Requirements

### Requirement: Format follows the deck saved on LigaMagic
The format the open deck is checked against SHALL be the format the deck is saved with on LigaMagic, as LigaMagic's deck page shows it: Commander 500 or Duel Commander 500 (checked as Commander 500 Duel). The deckbuilder SHALL show that format and SHALL NOT offer a control to change it. A deck saved in any other format, and a deck page that shows no format, SHALL be checked as Commander 500, and for a deck in another format the deckbuilder SHALL say that Commander 500 rules are applied.

#### Scenario: Deck saved as Duel Commander 500
- **WHEN** the user opens a deck that LigaMagic shows as Duel Commander 500
- **THEN** the deckbuilder shows "Duel Commander 500" and the legality check uses the Duel Commander banlist

#### Scenario: Deck saved in an unsupported format
- **WHEN** the user opens a deck that LigaMagic shows as Commander
- **THEN** the deckbuilder shows "Commander · regras do Commander 500" and checks it as Commander 500

#### Scenario: Format changed in LigaMagic's editor
- **WHEN** the user changes the deck's format in LigaMagic's editor, saves, and returns to the deck page
- **THEN** the deckbuilder checks the deck against the new format

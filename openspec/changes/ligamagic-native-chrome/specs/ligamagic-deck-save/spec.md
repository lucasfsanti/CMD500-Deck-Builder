# Spec Delta

## MODIFIED Requirements

### Requirement: Save writes the deck through LigaMagic's own editor
A "Salvar" control SHALL be offered in the deck bar whenever the card search is offered (see `card-search`). Saving SHALL open LigaMagic's own editor page for that deck in the same tab, replace its commander, partner commander, main deck, sideboard and maybeboard lists with the deckbuilder's deck, and submit with LigaMagic's own save button, so LigaMagic's own validation runs. Every other field on that page SHALL keep the value LigaMagic loaded.

#### Scenario: User saves after adding a card
- **WHEN** the user has added a card to Main Deck and clicks "Salvar"
- **THEN** LigaMagic saves the deck through its editor, returns to the deck page, and the deckbuilder shows the deck as LigaMagic now has it, including the added card, with no unsaved-changes indicator

#### Scenario: Fields LigaMagic Deckbuilder Enhancer doesn't manage
- **WHEN** the deck has a name, description, format, privacy setting and cover card on LigaMagic, and the user saves from the deckbuilder
- **THEN** each of those fields is unchanged on LigaMagic after the save

#### Scenario: Save is in progress
- **WHEN** the save is running on LigaMagic's editor page
- **THEN** the page shows a LigaMagic Deckbuilder Enhancer "Salvando no LigaMagic…" notice covering the editor, so the user does not edit LigaMagic's form at the same time

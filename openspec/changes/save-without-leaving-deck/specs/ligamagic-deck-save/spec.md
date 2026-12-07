# Spec Delta

## MODIFIED Requirements

### Requirement: Save writes the deck through LigaMagic's own editor
A "Salvar no LigaMagic" control SHALL be offered whenever the card search is offered (see `card-search`). Saving SHALL load LigaMagic's own editor page for that deck in a hidden frame on the deck page, replace its commander, partner commander, main deck, sideboard and maybeboard lists with the deckbuilder's deck, and submit with LigaMagic's own save button, so LigaMagic's own validation runs. Every other field on that page SHALL keep the value LigaMagic loaded. The tab SHALL stay on the deck page.

#### Scenario: User saves after adding a card
- **WHEN** the user has added a card to Main Deck and clicks "Salvar no LigaMagic"
- **THEN** LigaMagic saves the deck without the tab showing its editor, the deck page reloads, and the deckbuilder shows the deck as LigaMagic now has it, including the added card, with no unsaved-changes indicator

#### Scenario: Fields LigaMagic Deckbuilder Enhancer doesn't manage
- **WHEN** the deck has a name, description, format, privacy setting and cover card on LigaMagic, and the user saves from the deckbuilder
- **THEN** each of those fields is unchanged on LigaMagic after the save

#### Scenario: Save is in progress
- **WHEN** the save is running
- **THEN** the deck bar shows "Salvando no LigaMagic…" and the save control can't be clicked again

### Requirement: Rejected or interrupted saves keep the user's work
If LigaMagic's editor rejects the deck, the deckbuilder SHALL keep the user's edits unsaved, SHALL show LigaMagic's own message, and SHALL mark each card whose line LigaMagic flagged as invalid. If the hidden editor can't be used or doesn't answer, the deckbuilder SHALL say so and SHALL offer "Abrir no editor do LigaMagic", which saves through LigaMagic's editor page in the tab. The extension SHALL NOT retry or bypass anything on its own.

#### Scenario: LigaMagic's card limit
- **WHEN** the user saves a Commander 500 deck with 80 cards and LigaMagic answers "Limite de Cards"
- **THEN** the deckbuilder shows "Limite de Cards" with LigaMagic's text about the minimum, and the deck still shows unsaved changes

#### Scenario: LigaMagic flags a line
- **WHEN** the user saves and LigaMagic marks a main list line as invalid
- **THEN** the deckbuilder shows LigaMagic's message, lists that line, and marks that card in Main Deck

#### Scenario: Verification challenge
- **WHEN** the hidden editor shows something other than LigaMagic's editor or deck page
- **THEN** the deckbuilder says the save didn't happen in the background and offers "Abrir no editor do LigaMagic", which opens the editor in the tab and saves there

#### Scenario: Pending save expires
- **WHEN** the user opens LigaMagic's editor page for a deck more than 2 minutes after starting a save through the editor page that never ran
- **THEN** the extension doesn't touch the editor, and the stale save is discarded

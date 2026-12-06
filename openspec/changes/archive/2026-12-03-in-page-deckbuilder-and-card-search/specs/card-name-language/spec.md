# Spec Delta

## MODIFIED Requirements

### Requirement: Name-language toggle control
The deckbuilder view SHALL provide a control in the header that lets the user switch card-name display between English and Portuguese.

#### Scenario: User switches to Portuguese
- **WHEN** the user activates the toggle while card names are displaying in English
- **THEN** card names redisplay in Portuguese immediately, without a page reload

#### Scenario: User switches back to English
- **WHEN** the user activates the toggle while card names are displaying in Portuguese
- **THEN** card names redisplay in English immediately, without a page reload

### Requirement: Default name language is English
When no manual name-language preference has been stored yet, the deckbuilder view SHALL display card names in English.

#### Scenario: First open, no stored preference
- **WHEN** the deckbuilder view opens for the first time and no name-language preference has been stored before
- **THEN** card names display in English

### Requirement: Manual name-language choice persists across sessions
Once the user manually switches the name-language toggle, that choice SHALL be persisted and SHALL take precedence on every subsequent open of the deckbuilder view, until the user toggles again.

#### Scenario: Preference persists on reopen
- **WHEN** the user has manually selected Portuguese, then closes and reopens the deckbuilder view
- **THEN** the panel opens with card names displayed in Portuguese

#### Scenario: Preference persists across separate tabs
- **WHEN** the user has previously set a manual name-language preference, then opens the deckbuilder view for a different deck's page
- **THEN** that page's deckbuilder also opens with card names in the previously chosen language

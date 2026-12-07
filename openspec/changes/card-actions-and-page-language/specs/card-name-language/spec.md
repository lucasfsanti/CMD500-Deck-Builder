# Spec Delta

## MODIFIED Requirements

### Requirement: Card names follow LigaMagic's language
The deckbuilder SHALL show card names in the language LigaMagic's deck page shows them in, set by LigaMagic's own deck-menu option ("Alterar idioma para …"). It SHALL offer no language control of its own and store no preference. The Name sort SHALL use the names as shown.

#### Scenario: Deck shown in English
- **WHEN** LigaMagic shows the deck's card names in English
- **THEN** the deckbuilder shows English names, sorted by them under Name

#### Scenario: Switching through LigaMagic's menu
- **WHEN** the user picks "Alterar idioma para Português" in the deck menu
- **THEN** LigaMagic reloads the page and the deckbuilder shows Portuguese names

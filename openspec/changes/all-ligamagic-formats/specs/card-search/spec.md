# Spec Delta

## ADDED Requirements

### Requirement: Results close on a click outside the search
The card search's results list SHALL close when the user clicks anywhere outside the search (its field and its results list), keeping the typed query. Clicking, focusing or typing in the search field SHALL show the results for that query again. A click inside the results list, such as on a zone picker or an "Adicionar" button, SHALL NOT close it.

#### Scenario: User clicks the deck list while results are open
- **WHEN** the search shows results and the user clicks a zone of the deck list
- **THEN** the results list closes and the field still holds the query

#### Scenario: User returns to the search field
- **WHEN** the results list was closed by an outside click and the user clicks the search field
- **THEN** the results for the same query show again, without a new search request

### Requirement: Results show the card's mana cost
Each card result SHALL show the card's mana cost beside its name, with the same mana-symbol icons as the deck's rows, one group per face for a card whose faces have their own cost. The cost SHALL come from Scryfall, looked up by the result's English name without LigaMagic's variant suffix (e.g. "Counterspell (#7010)" is looked up as "Counterspell"), in one batched lookup per result list and through the same cache as deck enrichment. LigaMagic's search response carries no cost, and no LigaMagic request SHALL be added for it. Until Scryfall answers, or when it fails or has no cost (e.g. a land), the result SHALL show no cost, unchanged otherwise.

#### Scenario: User searches for a card
- **WHEN** the search lists "Tempestade Cerebral" (Brainstorm)
- **THEN** its result shows the blue mana symbol beside the name once Scryfall answers

#### Scenario: Scryfall is unreachable
- **WHEN** the search lists results and Scryfall cannot be reached
- **THEN** the results show without a cost and can still be added

### Requirement: Search shows LigaMagic's names with their accents
LigaMagic's search sends names with HTML entities (e.g. "Contram&aacute;gica"). The card search SHALL decode them as plain text, never as markup, so a result shows and is added as "Contramágica".

#### Scenario: Accented result
- **WHEN** the user searches for "contramágica"
- **THEN** the result shows "Contramágica"

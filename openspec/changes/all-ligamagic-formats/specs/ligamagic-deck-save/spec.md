# Spec Delta

## MODIFIED Requirements

### Requirement: Saved lists match LigaMagic's zones
The commander SHALL be saved in LigaMagic's commander field and the partner in its partner field. Main Deck cards SHALL go to the main list, Sideboard cards to the Sideboard list and Maybeboard cards to the maybeboard list. Each line SHALL use the same `<quantity> <card name>` format as the LigaMagic-import export.

#### Scenario: Deck with Sideboard cards on LigaMagic
- **WHEN** the captured deck had cards under LigaMagic's Sideboard and the user saves without moving them
- **THEN** those cards are still in LigaMagic's Sideboard after the save, not in its maybeboard

#### Scenario: User moves a Sideboard card to the Main Deck
- **WHEN** the user moves a Sideboard card into Main Deck and saves
- **THEN** LigaMagic has that card in its main list and no longer in its Sideboard

#### Scenario: User moves a Maybeboard card to the Sideboard
- **WHEN** the user moves a Maybeboard card into Sideboard and saves
- **THEN** LigaMagic has that card in its Sideboard list and no longer in its maybeboard

# Spec Delta

## ADDED Requirements

### Requirement: Partner under the Comandante header
When LigaMagic lists two cards under the "Comandante" header (in name order, not field order), the capture SHALL read the first as the commander and the second as the partner commander. A save SHALL keep the editor's own order when it holds the same pair, and SHALL keep each card's chosen printing while it stays in its field. A "Comandante Parceiro" header, where present, SHALL still mark the partner.

#### Scenario: Partner pair
- **WHEN** the deck page shows "Comandante (2)" with Ellie, Brick Master and Ellie, Vengeful Hunter
- **THEN** Ellie, Brick Master is the commander and Ellie, Vengeful Hunter the partner, and both are saved to their own LigaMagic fields

### Requirement: Every section of the list
The capture SHALL read every section of the "Padrão" tab, whether LigaMagic wraps it in a `.pdeck-block` or a plain `<div>`, as it does for a Commander deck's Sideboard, Maybeboard and Companion. It SHALL skip the "Companheiro" section, which repeats a Sideboard card.

#### Scenario: Commander deck with a Companion
- **WHEN** the page shows "Companheiro (1)" with Lurrus, and "Sideboard (2)" with Lurrus and Swords to Plowshares, each in a plain `<div>`
- **THEN** Lurrus and Swords to Plowshares are captured once each, in the Sideboard

### Requirement: Page name language
The capture SHALL report the language the page shows card names in: English when a card's link text differs from its Portuguese `data-lc-name` with accents and case set aside, Portuguese otherwise. On a Portuguese page the Portuguese name SHALL be the link text, which keeps the accents `data-lc-name` drops.

#### Scenario: Accents
- **WHEN** a link reads "Planície" and its `data-lc-name` is "Planicie"
- **THEN** the page is Portuguese and the card's Portuguese name is "Planície"

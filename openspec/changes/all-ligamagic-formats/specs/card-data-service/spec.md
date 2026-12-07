# Spec Delta

## ADDED Requirements

### Requirement: Enrichment carries legality for every format
Card enrichment SHALL carry Scryfall's legality for every format Scryfall reports, not only Commander, so the legality check can read the deck's own format. Enrichment cached before this change, which holds only Commander legality, SHALL be fetched again rather than read as missing data.

#### Scenario: Enriched card in a Pioneer deck
- **WHEN** a card is enriched and the deck's format is Pioneer
- **THEN** the legality check reads that card's Pioneer legality from the enrichment

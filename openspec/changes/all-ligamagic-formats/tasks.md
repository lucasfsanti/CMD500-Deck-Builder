# Tasks

## 1. Format rules

- [x] 1.1 Add `lib/format/formats.ts` with the rules table (design Decision 1) and resolve `readDeckFormat` to it by id or label. Verify: `formats.test.ts`, `deck-header.test.ts`.

## 2. Legality, budget, count

- [x] 2.1 Keep Scryfall's `legalities` map in the enrichment and move the cache to `scryfall-enrichment-v2` (Decision 2). Verify: `client.test.ts`.
- [x] 2.2 `checkLegality(cards, rules)` per legality source, `"unchecked"` for none. Verify: `check-legality.test.ts`.
- [x] 2.3 `calculateBudget` and `calculateCardCount` take the cap; gauges read it; root and demo show them only when the format has one (Decision 3). Verify: gauge tests, `DeckbuilderRoot.test.tsx`.

## 3. Singleton

- [x] 3.1 Singleton from the format in capture, `addCard` and card rows (Decision 4). Verify: `deck-state.test.ts`, `use-deck.test.ts`, `CardRow.test.tsx`.

## 4. Copy

- [x] 4.1 Deck bar without the Commander 500 fallback; footer note for unchecked legality; READMEs and manifest description no longer Commander 500 only.

## 5. Browser checks

- [x] 5.1 Fixture harness: deck pages carry a format header (Commander 500 by default; `deckFormatHeader`, `withDeckFormat`). `verify-legality.mjs` also loads Modern (no gauges, legality checked, quantity controls) and Commander 10 (over its R$10 cap).

## 6. Sideboard zone

- [x] 6.1 `sideboard` zone in types, capture (`zone-labels`, parser fallback), save (`txt_side`), dirty check and `groupCardsByZone`; `fromSideboard` removed (Decision 5). Verify: `deck-page-parser.test.ts`, `save-handoff.test.ts`, `end-to-end.test.ts`, `verify-save.mjs`.
- [x] 6.2 Budget counts Sideboard. Verify: `calculate-budget.test.ts`.
- [x] 6.3 Sideboard card in the deck list, in "Mover para…" and card search. Verify: `DeckbuilderRoot.test.tsx`, `CardSearch.test.tsx`, `verify-load.mjs`, `verify-zone-collapse.mjs`.

## 7. Totals for every format

- [x] 7.1 Footer shows the deck's value and card total for every format, unvalidated where the format has no cap (`calculateDeckValue`, `countDeckCards`, `FooterStat`; Decision 3). Verify: `formats.test.ts`, `DeckbuilderRoot.test.tsx`, `verify-legality.mjs` (Modern shows both totals, no gauge).

## 8. Card search

- [x] 8.1 Results close on a click outside the search and reopen from the field, keeping the query. Verify: `CardSearch.test.tsx`, `verify-card-search.mjs`.
- [x] 8.2 Decode LigaMagic's HTML entities in search names (`decodeHtmlEntities`). Verify: `card-search.test.ts`, `verify-card-search.mjs`.
- [x] 8.3 Mana cost beside each result, from one batched Scryfall lookup (`lookupCards` prop, `scryfallLookupName`). Verify: `CardSearch.test.tsx`, `verify-card-search.mjs`.

## 9. Card names

- [x] 9.1 Portuguese name from the link's `data-lc-name`, so the language toggle works when LigaMagic shows the deck in English. Verify: `deck-page-parser.test.ts`, `verify-card-search.mjs`.

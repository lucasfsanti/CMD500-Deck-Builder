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

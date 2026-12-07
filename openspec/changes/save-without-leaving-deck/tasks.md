# Tasks

## 1. Hidden editor save

- [x] 1.1 `buildSaveLists` returns the card id behind each list line (Decision 3). Verify: `save-handoff.test.ts`.
- [x] 1.2 `readEditorErrors` reads LigaMagic's popup and line markers from the editor document (Decision 3). Verify: `hidden-editor-save.test.ts` on the editor fixture.
- [x] 1.3 `saveInHiddenEditor` loads the editor in a hidden frame, fills and submits, and resolves `saved`, `rejected` or `unavailable` (Decisions 1–2). Verify: `hidden-editor-save.test.ts` with a fake frame.

## 2. Deckbuilder

- [x] 2.1 `useDeck.startSave` uses the hidden editor; `saved` reloads through the `submitted` hand-off; `rejected` and `unavailable` keep the edits and set `saveError` (Decisions 4–5). `openEditorSave` keeps today's visible-editor save. Verify: `use-deck.test.ts`.
- [x] 2.2 Save error panel and flagged-card marks. Verify: `DeckbuilderRoot.test.tsx`.

## 3. Browser checks

- [x] 3.1 `verify-save.mjs`: saved without the tab leaving the deck page; LigaMagic's "Limite de Cards" and a flagged line shown in the deckbuilder; the fallback opens the visible editor.

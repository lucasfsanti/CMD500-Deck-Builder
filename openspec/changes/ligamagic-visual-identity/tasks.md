# Tasks

## 1. Tokens and contrast test

- [x] 1.1 Add `extension/src/ui/contrast.test.ts` per design Decision 8. It parses the `:host` tokens from `panel.css` and asserts the declared pairs. Run it once against the current stylesheet to confirm it can fail. Verify: it reports the current dark pairs, and the new token set from 1.2 passes.
- [x] 1.2 Replace the token set in `panel.css` with the single light set from design Decisions 1–2, adding `--lmde-primary`, `--lmde-primary-strong` (plus hover), `--lmde-status-good`/`-fill` and `--lmde-status-bad`. Delete the dark default, the `prefers-color-scheme` block and the `[data-theme]` selectors. Verify: `contrast.test.ts` passes and `grep -n "prefers-color-scheme\|data-theme" extension/src` returns nothing.
- [x] 1.3 Retune `--lmde-mana-*`, `--lmde-mana-land` and `--lmde-price` for white per design Decision 3, using the `dataviz` skill's palette validator. Verify: the validator passes for the eight chart buckets, and `contrast.test.ts` covers rail and chart colors at 3:1 or above.

## 2. Typography

- [x] 2.1 Set the font stack and `tabular-nums` per design Decision 4, and drop the monospace numeral stack. Verify: a jsdom/Playwright check on a fixture page that loads Open Sans shows the computed `font-family` of a card row starting with "Open Sans", and a price cell has `font-variant-numeric: tabular-nums`.

## 3. Components and header

- [x] 3.1 Restyle buttons, inputs, selects, menus, zone headers, card rows and tiles per design Decision 5, without changing markup or behavior. Verify: the existing component tests pass unchanged, and a Playwright focus check shows the primary focus ring on the search, quantity and price inputs.
- [x] 3.2 Restyle the header as the orange bar with the white LigaMagic Deckbuilder Enhancer mark per design Decision 6. Add a white/monochrome logo variant if none exists. Verify: a screenshot of the in-page fixture shows the orange header with the LigaMagic Deckbuilder Enhancer logo, `contrast.test.ts` covers header text, and `grep -rni "ligamagic" extension/public/icons extension/src/ui` finds no LigaMagic logo asset.
- [x] 3.3 Retune `BarChart` and `src/ui/components/charts/*` colors to the new tokens. Verify: the chart tests pass and the chart screenshot from 3.4 has legible bars and labels.
- [ ] 3.4 Take before/after screenshots of the deckbuilder on a fixture deck page (List view, Visual view, analytics, an over-budget state and an illegal card) at deviceScaleFactor 2, saved under the change folder. Verify: the maintainer reviews them against a real LigaMagic deck page side by side.
  - Status: "after" captures are in `screenshots/` (list and visual view of the own-deck fixture, list view of the full fixture). "Before" captures, over-budget and illegal-card states, and the maintainer side-by-side review are still open.

## 4. Remove theming

- [x] 4.1 Remove the theme toggle, `extension/src/deckbuilder/use-theme-preference` and its test, the `themeTarget` prop and `data-theme` handling in `ui-entry.tsx`/`DeckbuilderRoot.tsx`, and the demo's theme toggle and theme store in `extension/src/demo/DemoRoot.tsx`, and clear the stored theme key once on load per design Decision 7. Update `extension/src/content/deckbuilder-host.test.ts` to assert the single light token set instead of `:host([data-theme="light"])`. Verify: `npm run typecheck` and `npm test` pass, a unit test confirms the old key is removed, and `grep -rn "theme" extension/src` shows only unrelated hits.
- [x] 4.2 Update README and `extension/README.md` mentions of dark mode or the theme toggle. Verify: `grep -niE "tema escuro|modo escuro|dark" README.md extension/README.md` returns nothing stale.

## 5. Design system and assets

- [ ] 5.1 Rewrite `design-system/docs/night-ledger.md (now `visual-identity.md`)` as the new identity doc per design Decision 9, renaming the file if the identity is renamed and updating references to it. Verify: `npm run build` in `design-system/` succeeds and the doc's token table matches `panel.css`.
  - Status: the doc is rewritten as `design-system/docs/visual-identity.md`, and `.design-sync/conventions.md` and `NOTES.md` are updated. `npm run build` in `design-system/` was not verified, because that package has no `node_modules` installed (it fails on `esbuild` not found).
- [ ] 5.2 Rebuild the `docs/` demo (`npm run build:demo`) and re-capture the README banner and store screenshots from the new UI. Verify: the demo renders in the light theme, and the images in `.github/images/` and those listed in the store listing are replaced.
  - Status: the `docs/` demo is rebuilt. The README banner and store screenshots are not yet re-captured.

## 6. Integration check

- [ ] 6.1 Run `npm run typecheck`, `npm test`, `npm run build`, every `scripts/verify-*.mjs` and `openspec validate ligamagic-visual-identity --strict`. Verify: all pass.
  - Status: typecheck, `npm test`, `npm run build` and all eleven `scripts/verify-*.mjs` pass. `openspec validate` was not run, since the CLI isn't installed locally.
- [ ] 6.2 Maintainer check on the real site with the unpacked build. The deckbuilder, "Ver página original" and the save hand-off to LigaMagic's editor read as one product: same font, same orange and green, no dark surfaces.

## 7. Header title, floating toggle and card menu (added after review)

- [x] 7.1 Remove the header logo mark and make the visible `h1` read "LigaMagic Deckbuilder Enhancer", in the deckbuilder and the demo, per design Decision 6. Verify: a unit test finds the heading text and no `svg` in the header, and `verify-load.mjs` reads the title in a real browser.
- [x] 7.2 Restyle "Abrir LigaMagic Deckbuilder Enhancer" and move "Ver página original" to a floating bottom-right button with the same style and position, per design Decision 10. Verify: a unit test finds the button outside the header, and `verify-load.mjs` measures it 20px from the right and bottom edges with background `rgb(199, 70, 0)`.
- [x] 7.3 Add the right-click card menu per design Decision 11 and the `deck-organizer` delta. Verify: unit tests cover the item list, a move, removal, no removal for Comandante, and closing on Escape and outside click; `verify-load.mjs` right-clicks a real Main Deck row and checks the items.

## Workflow follow-up

- Re-sync the design system to claude.ai/design (maintainer step; it publishes outside the repo).

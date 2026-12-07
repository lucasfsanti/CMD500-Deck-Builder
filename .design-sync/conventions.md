## Using this design system

This is LigaMagic Deckbuilder Enhancer's real LigaMagic-aligned component set — a
Commander 500 (Magic: The Gathering) deck-building UI. It is **data-driven,
not decorative**: every component takes a real domain object as its prop,
never a generic string/children API. Build new screens by composing these
11 components with real `DeckCard` data, not by inventing markup.

### Setup: drag-and-drop context

`CardRow`, `CardVisualTile`, and `ZoneSection` call dnd-kit's
`useSortable`/`useDroppable` internally. Wrap any composition that includes
them in a dnd-kit `DndContext`, and wrap sibling rows/tiles in a
`SortableContext` with their real id list — without it, drag handles are
inert and you'll see console warnings:

```tsx
import { DndContext } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { ZoneSection } from "ligamagic-deckbuilder-enhancer-design-system";

<DndContext>
  <ZoneSection zone="mainDeck" cards={deckCards} nameLanguage="pt" />
</DndContext>;
```

`ZoneSection` already wraps its own rows/tiles in per-group
`SortableContext`s — you only need the outer `DndContext`. A standalone
`CardRow`/`CardVisualTile` (outside `ZoneSection`) additionally needs its
own `SortableContext` with that card's id.

### The styling idiom: fixed classes + CSS custom properties

There are **no utility classes and no style props** (no `color=`, no
`variant=` beyond the few enumerated below). Each component renders a fixed
set of `lmde-*` class names (e.g. `lmde-card`, `lmde-tile`, `lmde-gauge`,
`lmde-chart`) whose entire look comes from `--lmde-*` CSS custom properties
defined on `:root`/`:host` in `styles.css`. **Reskin by changing token
values, never by adding classes.**

Key tokens (full table and rationale in `guidelines/visual-identity.md`):

| Token | Role |
|---|---|
| `--lmde-text`, `--lmde-text-soft`, `--lmde-bg`, `--lmde-bg-raised`, `--lmde-bg-hover`, `--lmde-line`, `--lmde-line-strong` | Text/surface/border base (white canvas, LigaMagic grays) |
| `--lmde-primary` / `--lmde-primary-strong` / `--lmde-primary-hover` | LigaMagic orange: exact `#ff5a00` for the header bar and non-text accents, a darker shade for small white labels |
| `--lmde-status-good` / `--lmde-status-good-fill` / `--lmde-status-bad` / `--lmde-status-warn` | Status colors (LigaMagic's green and red), separate from mana colors |
| `--lmde-mana-c/w/u/b/r/g/gold/land` | Mana-color identity for rails and the "Cor" chart |
| `--lmde-price` | Card prices |
| `--lmde-status-good-soft` / `--lmde-status-bad-soft` | Low-alpha status backgrounds |
| `--lmde-font-body` | Open Sans (inherited from LigaMagic's page, never fetched) with a system fallback; numerals use `tabular-nums` |

There is a single light theme with no dark variant. Every text/background
pair holds 4.5:1 (3:1 for large text and non-text marks), checked by
`extension/src/ui/contrast.test.ts`.

### Required domain data

Compose these components from real `DeckCard` objects (exported by this
package, along with `Zone`, `Format`, `Bucket`, `BudgetResult`,
`CardCountResult`, `LegalityResult`). **Don't hand-compute derived values**
— call the exported pure functions on a card list instead:

```tsx
import { ZoneSection, BudgetGauge, calculateBudget, type DeckCard } from "ligamagic-deckbuilder-enhancer-design-system";

const cards: DeckCard[] = [/* real DeckCard objects */];

<>
  <BudgetGauge budget={calculateBudget(cards)} />
  <DndContext>
    <ZoneSection zone="mainDeck" cards={cards} nameLanguage="pt" />
  </DndContext>
</>;
```

Also exported: `calculateCardCount`, `checkLegality`, `manaCurveBuckets`,
`colorBuckets`, `typeBuckets`, `displayName`, `isBasicLand`.

### Language

The product UI is **Portuguese (pt-BR) only** — always pass
`nameLanguage="pt"` and write copy in pt-BR, never English.

### Where the real source lives

Read `styles.css` (imports the real, shipped `panel.css` token file) and
`guidelines/visual-identity.md` before hand-tuning any color or spacing value
— they're the canonical definitions this summary is drawn from.

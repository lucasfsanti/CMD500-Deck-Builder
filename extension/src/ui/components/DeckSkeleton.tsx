import type { DeckCard, Zone } from "../../lib/deck/types";
import { ViewControlsRow, ViewIcon } from "./DeckToolbar";
import { FilterIcon } from "./FilterMenu";

export interface DeckSkeletonProps {
  /** The cards read from the page so far (none while the page is still being read). */
  cards: readonly DeckCard[];
  /** What is happening, for the status line and screen readers. */
  message: string;
  /** The deck will have card search in its toolbar (a deck the user can edit). */
  canEdit?: boolean;
}

/** The view controls' placeholder shows the deckbuilder's starting choices, so each box is as wide as the real control will be. */
const SKELETON_VIEW = {
  viewMode: "list",
  onViewModeChange: () => {},
  groupingAxis: "type",
  onGroupingAxisChange: () => {},
  sortAxis: "cmc",
  onSortAxisChange: () => {},
} as const;

/** Rows shown in Main Deck before the page has been read. */
const DEFAULT_ROWS = 24;
/** Enough rows to fill the screen; more would only lengthen the page. */
const MAX_ROWS = 100;
/** Group sizes, repeated, so the placeholder groups vary like a real deck's. */
const GROUP_SIZES = [6, 4, 3, 5, 2, 8];
/** Name widths (%), repeated, so the rows don't look stamped. */
const NAME_WIDTHS = [62, 48, 71, 55, 40, 66, 52, 76, 45, 58, 69, 50];

function quantityIn(cards: readonly DeckCard[], zone: Zone): number {
  return cards.filter((c) => c.zone === zone).reduce((sum, c) => sum + c.quantity, 0);
}

/** Splits `rows` rows into placeholder groups, the last one taking what's left. */
function groupSizes(rows: number): number[] {
  const sizes: number[] = [];
  let left = rows;
  for (let i = 0; left > 0; i++) {
    const size = Math.min(GROUP_SIZES[i % GROUP_SIZES.length]!, left);
    sizes.push(size);
    left -= size;
  }
  return sizes;
}

function SkeletonRow({ index }: { index: number }) {
  const pips = (index % 3) + 1;
  return (
    <div className="lmde-skeleton__row">
      <span className="lmde-skeleton lmde-skeleton__qty" />
      <span className="lmde-skeleton lmde-skeleton__name" style={{ width: `${NAME_WIDTHS[index % NAME_WIDTHS.length]}%` }} />
      <span className="lmde-skeleton__pips">
        {Array.from({ length: pips }, (_, i) => (
          <span key={i} className="lmde-skeleton lmde-skeleton__pip" />
        ))}
      </span>
      <span className="lmde-skeleton lmde-skeleton__price" />
    </div>
  );
}

function SkeletonGroup({ rows, firstIndex }: { rows: number; firstIndex: number }) {
  return (
    <div className="lmde-group">
      <div className="lmde-group__label">
        <span className="lmde-skeleton lmde-skeleton__group-title" style={{ width: `${70 + (firstIndex % 4) * 14}px` }} />
        {/* A line of the label's text, so the label is as tall as a real one. */}
        <span aria-hidden="true">{"\u200b"}</span>
      </div>
      <div className="lmde-group__cards">
        {Array.from({ length: rows }, (_, i) => (
          <SkeletonRow key={i} index={firstIndex + i} />
        ))}
      </div>
    </div>
  );
}

function SkeletonZoneHeader({ title, count, children }: { title: string; count: number | undefined; children?: React.ReactNode }) {
  return (
    <div className="lmde-zone__header">
      <span className="lmde-zone__title">
        {title}
        {count === undefined ? (
          <span className="lmde-skeleton lmde-skeleton__count" />
        ) : (
          <span className="lmde-zone__count">({count})</span>
        )}
      </span>
      {children}
    </div>
  );
}

/** A typical curve's column heights, in percent. */
const SKELETON_CURVE = [8, 45, 90, 70, 40, 22, 12, 8];

/** The charts card while the deck loads: its tabs, a curve and a legend. */
function SkeletonCharts() {
  return (
    <div className="lmde-charts">
      <div className="lmde-skeleton__chart-tabs">
        <span className="lmde-skeleton" />
        <span className="lmde-skeleton" />
        <span className="lmde-skeleton" />
      </div>
      <span className="lmde-skeleton lmde-skeleton__chart-title" />
      <div className="lmde-skeleton__curve">
        {SKELETON_CURVE.map((height, i) => (
          <span key={i} className="lmde-skeleton" style={{ height: `${height}%` }} />
        ))}
      </div>
      <span className="lmde-skeleton lmde-skeleton__chart-legend" />
    </div>
  );
}

/**
 * The toolbar's placeholder: DeckToolbar's own pieces, with their classes and
 * content but hidden inside a shimmering box, so each box is the real
 * control's size at every width and the row wraps as the real one will:
 * "Filtros" and "Exibição" on phones, "Filtros" and the view, grouping and
 * sort controls on wider screens, and card search on a deck the
 * user can edit.
 */
function SkeletonToolbar({ canEdit }: { canEdit: boolean }) {
  return (
    <div className="lmde-toolbar" aria-hidden="true">
      <span className="lmde-filter">
        <span className="lmde-skeleton lmde-skeleton__ghost">
          <span className="lmde-filter__button">
            <FilterIcon />
            Filtros
          </span>
        </span>
      </span>
      <span className="lmde-filter lmde-view-menu">
        <span className="lmde-skeleton lmde-skeleton__ghost">
          <span className="lmde-filter__button">
            <ViewIcon />
            Exibição
          </span>
        </span>
      </span>
      <ViewControlsRow ghost {...SKELETON_VIEW} />
      {canEdit && (
        <div className="lmde-toolbar__end">
          <span className="lmde-search lmde-skeleton lmde-skeleton__search" />
        </div>
      )}
    </div>
  );
}

/**
 * The deck's first load, in the deck's own shape (toolbar, card preview,
 * charts and the three zones), so the page doesn't jump when the cards
 * arrive. Until the cards have their Scryfall data, the real deck would show
 * every card under "Outros" and regroup a moment later.
 *
 * Once the page has been read, the zones show their real card counts and
 * Main Deck as many placeholder rows as it has distinct cards.
 */
export function DeckSkeleton({ cards, message, canEdit = false }: DeckSkeletonProps) {
  const read = cards.length > 0;
  // "Comandante" and "Comandante Parceiro" are groups of their own, as in
  // the deck; the rest of Main Deck's groups wait for the cards' types.
  const commanderGroups = (["comandante", "comandanteParceiro"] as const)
    .map((zone) => cards.filter((c) => c.zone === zone).length)
    .filter((n) => n > 0);
  const mainRows = read ? cards.filter((c) => c.zone === "mainDeck").length : DEFAULT_ROWS;
  const sizes = [...commanderGroups, ...groupSizes(Math.min(mainRows, MAX_ROWS))];
  const firstIndexes = sizes.map((_, i) => sizes.slice(0, i).reduce((sum, n) => sum + n, 0));
  const count = (zone: Zone) => (read ? quantityIn(cards, zone) : undefined);

  return (
    <div className="lmde-tab__skeleton" aria-busy="true">
      <SkeletonToolbar canEdit={canEdit} />
      <div className="lmde-tab__main-row">
        <aside className="lmde-tab__side" aria-hidden="true">
          <div className="lmde-preview lmde-skeleton" />
          <SkeletonCharts />
        </aside>
        <div className="lmde-tab__deck-list">
          <section className="lmde-zone">
            <SkeletonZoneHeader title="Main Deck" count={count("mainDeck")}>
              <span className="lmde-skeleton__status" role="status" aria-live="polite">
                <span className="lmde-spinner lmde-spinner--small" aria-hidden="true" />
                {message}
              </span>
            </SkeletonZoneHeader>
            <div className="lmde-zone__dropzone lmde-zone__dropzone--columns" aria-hidden="true">
              {sizes.map((rows, i) => (
                <SkeletonGroup key={i} rows={rows} firstIndex={firstIndexes[i]!} />
              ))}
            </div>
          </section>
          <section className="lmde-zone lmde-zone--collapsed" aria-hidden="true">
            <SkeletonZoneHeader title="Sideboard" count={count("sideboard")}>
              <span className="lmde-skeleton lmde-skeleton__chevron" />
            </SkeletonZoneHeader>
          </section>
          <section className="lmde-zone lmde-zone--collapsed" aria-hidden="true">
            <SkeletonZoneHeader title="Maybeboard" count={count("maybeboard")}>
              <span className="lmde-skeleton lmde-skeleton__chevron" />
            </SkeletonZoneHeader>
          </section>
        </div>
      </div>
    </div>
  );
}

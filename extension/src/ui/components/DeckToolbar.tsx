import { useRef, type ReactNode, type RefObject } from "react";
import type { GroupingAxis, SortAxis } from "../../lib/organizer/group-sort";
import type { DeckFilter } from "../../lib/organizer/deck-filter";
import { FilterMenu } from "./FilterMenu";
import type { ViewMode } from "./ZoneSection";
import { usePopover } from "./use-popover";

const GROUPING_AXIS_LABELS: Record<GroupingAxis, string> = {
  type: "Tipo",
  color: "Cor",
  cmc: "Custo de Mana",
};

const SORT_AXIS_LABELS: Record<SortAxis, string> = {
  cmc: "Custo de Mana",
  name: "Nome",
  color: "Cor",
  price: "Valor (R$)",
};

/** The views, in the selector's order (Moxfield's views). */
const VIEW_MODE_LABELS: Record<ViewMode, string> = {
  list: "Texto",
  stacks: "Pilhas",
  visual: "Grade",
  compact: "Grade Compacta",
};

/**
 * Each view select's name and options, in order: what the loading screen's
 * placeholders (DeckSkeleton) are sized from.
 */
export const VIEW_FIELDS: readonly { name: string; options: readonly string[] }[] = [
  { name: "Visualização", options: Object.values(VIEW_MODE_LABELS) },
  { name: "Agrupar por", options: Object.values(GROUPING_AXIS_LABELS) },
  { name: "Ordenar por", options: Object.values(SORT_AXIS_LABELS) },
];

export interface DeckToolbarProps {
  filter: DeckFilter;
  onFilterChange(filter: DeckFilter): void;
  viewMode: ViewMode;
  onViewModeChange(mode: ViewMode): void;
  groupingAxis: GroupingAxis;
  onGroupingAxisChange(axis: GroupingAxis): void;
  sortAxis: SortAxis;
  onSortAxisChange(axis: SortAxis): void;
  /** Shows "↻" when the order no longer follows the sort axis (a custom order). */
  showResync: boolean;
  onResync(): void;
  /** Card search, at the row's right end (only on a deck the user can edit). */
  search?: ReactNode;
}

type ViewChoices = Pick<
  DeckToolbarProps,
  "viewMode" | "onViewModeChange" | "groupingAxis" | "onGroupingAxisChange" | "sortAxis" | "onSortAxisChange"
>;

interface ViewSelectsProps extends ViewChoices {
  labelClassName: string;
  textClassName: string;
  firstSelectRef?: RefObject<HTMLSelectElement>;
}

/** "Visualização", "Agrupar por" and "Ordenar por", each a labeled select. */
function ViewSelects(p: ViewSelectsProps) {
  return (
    <>
      <label className={p.labelClassName}>
        <span className={p.textClassName}>Visualização</span>
        <select
          ref={p.firstSelectRef}
          value={p.viewMode}
          onChange={(e) => p.onViewModeChange(e.target.value as ViewMode)}
        >
          {Object.entries(VIEW_MODE_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label className={p.labelClassName}>
        <span className={p.textClassName}>Agrupar por</span>
        <select value={p.groupingAxis} onChange={(e) => p.onGroupingAxisChange(e.target.value as GroupingAxis)}>
          {Object.entries(GROUPING_AXIS_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label className={p.labelClassName}>
        <span className={p.textClassName}>Ordenar por</span>
        <select value={p.sortAxis} onChange={(e) => p.onSortAxisChange(e.target.value as SortAxis)}>
          {Object.entries(SORT_AXIS_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
    </>
  );
}

export function ViewIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path
        d="M1 3h6M11 3h2M1 7h2M7 7h6M1 11h6M11 11h2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="9" cy="3" r="1.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="5" cy="7" r="1.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="9" cy="11" r="1.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * "Exibição": on phones, the view, grouping and sort selects move into a
 * menu beside "Filtros", each with its name above it, so the row keeps
 * little room and no select is left without a visible name. Wider screens
 * show the selects in the row instead (CSS picks one or the other).
 */
export function ViewMenu(p: ViewChoices) {
  const firstSelectRef = useRef<HTMLSelectElement>(null);
  const { open, setOpen, rootRef, buttonRef, panelId, onKeyDown } = usePopover(() =>
    firstSelectRef.current?.focus(),
  );

  return (
    <div className="lmde-filter lmde-view-menu" ref={rootRef} onKeyDown={open ? onKeyDown : undefined}>
      <button
        ref={buttonRef}
        type="button"
        className="lmde-filter__button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((o) => !o)}
      >
        <ViewIcon />
        Exibição
      </button>
      {open && (
        <div
          className="lmde-filter__panel lmde-view-menu__panel"
          id={panelId}
          role="dialog"
          aria-label="Visualização, agrupamento e ordenação"
        >
          <ViewSelects
            {...p}
            labelClassName="lmde-filter__section"
            textClassName="lmde-filter__heading"
            firstSelectRef={firstSelectRef}
          />
        </div>
      )}
    </div>
  );
}

/**
 * The row under the deck bar: "Filtros" and the view, grouping and sort
 * controls on the left; card search at the right end. Card names follow
 * the language LigaMagic's own deck menu sets. It scrolls away with the
 * page; only the deck bar above it stays. On phones the view, grouping and
 * sort controls sit in the "Exibição" menu (ViewMenu).
 */
export function DeckToolbar(p: DeckToolbarProps) {
  return (
    <div className="lmde-toolbar">
      <FilterMenu filter={p.filter} onFilterChange={p.onFilterChange} />
      <ViewMenu {...p} />
      <ViewSelects
        {...p}
        labelClassName="lmde-tab__grouping lmde-toolbar__view"
        textClassName="lmde-tab__grouping-text"
      />
      {p.showResync && (
        <button
          type="button"
          className="lmde-tab__resync-sort"
          title="Redefine a ordenação para o eixo ativo, descartando a ordem manual"
          aria-label="Redefinir ordenação para o eixo ativo"
          onClick={p.onResync}
        >
          ↻
        </button>
      )}
      {p.search && <div className="lmde-toolbar__end">{p.search}</div>}
    </div>
  );
}

import type { ReactNode } from "react";
import type { GroupingAxis, SortAxis } from "../../lib/organizer/group-sort";
import type { DeckFilter } from "../../lib/organizer/deck-filter";
import { FilterMenu } from "./FilterMenu";
import type { ViewMode } from "./ZoneSection";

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

/**
 * View-toggle icons: each button carries its accessible name via
 * aria-label. fill="currentColor" lets the button[aria-pressed="true"]
 * color rule recolor the icon.
 */
function ListIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <rect x="1" y="2" width="12" height="2" rx="1" fill="currentColor" />
      <rect x="1" y="6" width="12" height="2" rx="1" fill="currentColor" />
      <rect x="1" y="10" width="12" height="2" rx="1" fill="currentColor" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <rect x="1" y="1" width="5" height="5" rx="1" fill="currentColor" />
      <rect x="8" y="1" width="5" height="5" rx="1" fill="currentColor" />
      <rect x="1" y="8" width="5" height="5" rx="1" fill="currentColor" />
      <rect x="8" y="8" width="5" height="5" rx="1" fill="currentColor" />
    </svg>
  );
}

function StacksIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <rect x="1" y="1" width="5" height="2.5" rx="0.75" fill="currentColor" />
      <rect x="1" y="4.5" width="5" height="2.5" rx="0.75" fill="currentColor" />
      <rect x="1" y="8" width="5" height="5" rx="1" fill="currentColor" />
      <rect x="8" y="1" width="5" height="2.5" rx="0.75" fill="currentColor" />
      <rect x="8" y="4.5" width="5" height="8.5" rx="1" fill="currentColor" />
    </svg>
  );
}

function CompactGridIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      {[1, 5.25, 9.5].flatMap((y) =>
        [1, 5.25, 9.5].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="3.5" height="3.5" rx="0.75" fill="currentColor" />),
      )}
    </svg>
  );
}

/** The view toggle's buttons, in order (Moxfield's views). */
const VIEW_OPTIONS: { mode: ViewMode; label: string; Icon: () => JSX.Element }[] = [
  { mode: "list", label: "Ver em lista", Icon: ListIcon },
  { mode: "visual", label: "Ver em modo visual", Icon: GridIcon },
  { mode: "stacks", label: "Ver em pilhas", Icon: StacksIcon },
  { mode: "compact", label: "Ver em grade compacta", Icon: CompactGridIcon },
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

/**
 * The row under the deck bar: "Filtros" and the view, grouping and sort
 * controls on the left; card search at the right end. Card names follow
 * the language LigaMagic's own deck menu sets. It scrolls away with the
 * page; only the deck bar above it stays.
 */
export function DeckToolbar(p: DeckToolbarProps) {
  return (
    <div className="lmde-toolbar">
      <FilterMenu filter={p.filter} onFilterChange={p.onFilterChange} />
      <div className="lmde-tab__view-toggle" role="group" aria-label="Modo de visualização">
        <span className="lmde-tab__view-toggle-label">Visualização</span>
        {VIEW_OPTIONS.map(({ mode, label, Icon }) => (
          <button
            key={mode}
            type="button"
            aria-pressed={p.viewMode === mode}
            aria-label={label}
            title={label}
            onClick={() => p.onViewModeChange(mode)}
          >
            <Icon />
          </button>
        ))}
      </div>
      <label className="lmde-tab__grouping">
        <span className="lmde-tab__grouping-text">Agrupar por</span>
        <select value={p.groupingAxis} onChange={(e) => p.onGroupingAxisChange(e.target.value as GroupingAxis)}>
          {Object.entries(GROUPING_AXIS_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label className="lmde-tab__grouping">
        <span className="lmde-tab__grouping-text">Ordenar por</span>
        <select value={p.sortAxis} onChange={(e) => p.onSortAxisChange(e.target.value as SortAxis)}>
          {Object.entries(SORT_AXIS_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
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

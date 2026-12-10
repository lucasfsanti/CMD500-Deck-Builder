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

/** The views, in the selector's order (Moxfield's views). */
const VIEW_MODE_LABELS: Record<ViewMode, string> = {
  list: "Lista",
  visual: "Visual",
  stacks: "Pilhas",
  compact: "Grade compacta",
};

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
      <label className="lmde-tab__grouping">
        <span className="lmde-tab__grouping-text">Visualização</span>
        <select value={p.viewMode} onChange={(e) => p.onViewModeChange(e.target.value as ViewMode)}>
          {Object.entries(VIEW_MODE_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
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

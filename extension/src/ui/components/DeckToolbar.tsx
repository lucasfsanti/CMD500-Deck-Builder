import type { NameLanguage } from "../../lib/deck/display-name";
import type { GroupingAxis, SortAxis } from "../../lib/organizer/group-sort";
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

export interface DeckToolbarProps {
  filterText: string;
  onFilterTextChange(text: string): void;
  viewMode: ViewMode;
  onViewModeChange(mode: ViewMode): void;
  groupingAxis: GroupingAxis;
  onGroupingAxisChange(axis: GroupingAxis): void;
  sortAxis: SortAxis;
  onSortAxisChange(axis: SortAxis): void;
  /** Shows "↻" when the order no longer follows the sort axis (custom order, or a stale Name sort). */
  showResync: boolean;
  onResync(): void;
  nameLanguage: NameLanguage;
  onNameLanguageChange(language: NameLanguage): void;
}

/**
 * The row between the deck bar and the deck: the universal name filter, then
 * the view, grouping, sort and card-name language controls. It scrolls away
 * with the page; only the deck bar above it stays.
 */
export function DeckToolbar(p: DeckToolbarProps) {
  const toPt = p.nameLanguage === "en";
  return (
    <div className="c500-toolbar">
      <input
        type="search"
        className="c500-toolbar__filter"
        placeholder="Filtrar cartas por nome…"
        aria-label="Filtrar cartas do deck por nome"
        value={p.filterText}
        onChange={(e) => p.onFilterTextChange(e.target.value)}
      />
      <div className="c500-tab__view-toggle" role="group" aria-label="Modo de visualização">
        <span className="c500-tab__view-toggle-label">Visualização</span>
        <button
          type="button"
          aria-pressed={p.viewMode === "list"}
          aria-label="Ver em lista"
          title="Ver em lista"
          onClick={() => p.onViewModeChange("list")}
        >
          <ListIcon />
        </button>
        <button
          type="button"
          aria-pressed={p.viewMode === "visual"}
          aria-label="Ver em modo visual"
          title="Ver em modo visual"
          onClick={() => p.onViewModeChange("visual")}
        >
          <GridIcon />
        </button>
      </div>
      <label className="c500-tab__grouping">
        Agrupar por
        <select value={p.groupingAxis} onChange={(e) => p.onGroupingAxisChange(e.target.value as GroupingAxis)}>
          {Object.entries(GROUPING_AXIS_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label className="c500-tab__grouping">
        Ordenar por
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
          className="c500-tab__resync-sort"
          title="Redefine a ordenação para o eixo ativo — descarta qualquer ordem manual e, se a ordenação for por Nome, resincroniza com o idioma atual"
          aria-label="Redefinir ordenação para o eixo ativo"
          onClick={p.onResync}
        >
          ↻
        </button>
      )}
      <button
        type="button"
        className="c500-tab__name-language-toggle"
        aria-label={toPt ? "Mudar nomes das cartas para português" : "Mudar nomes das cartas para inglês"}
        title={toPt ? "Mudar nomes das cartas para português" : "Mudar nomes das cartas para inglês"}
        onClick={() => p.onNameLanguageChange(toPt ? "pt" : "en")}
      >
        {toPt ? "PT" : "EN"}
      </button>
    </div>
  );
}

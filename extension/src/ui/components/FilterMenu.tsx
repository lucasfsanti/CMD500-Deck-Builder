import { useRef } from "react";
import {
  CMC_FILTER_MAX,
  EMPTY_DECK_FILTER,
  activeFilterCount,
  type DeckFilter,
  type FilterColor,
  type FilterType,
} from "../../lib/organizer/deck-filter";
import { TYPE_GROUP_LABELS, TYPE_ORDER } from "../../lib/organizer/group-sort";
import { ManaCostIcons } from "./ManaCostIcons";
import { usePopover } from "./use-popover";

const COLORS: { color: FilterColor; label: string }[] = [
  { color: "W", label: "Branco" },
  { color: "U", label: "Azul" },
  { color: "B", label: "Preto" },
  { color: "R", label: "Vermelho" },
  { color: "G", label: "Verde" },
  { color: "C", label: "Incolor" },
];

const CMC_VALUES = Array.from({ length: CMC_FILTER_MAX + 1 }, (_, i) => i);

export interface FilterMenuProps {
  filter: DeckFilter;
  onFilterChange(filter: DeckFilter): void;
}

export function FilterIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M1 2h12L8.5 7.5V12l-3 1.2V7.5z" fill="currentColor" />
    </svg>
  );
}

/** Adds the value to the list, or takes it out when it is already there. */
function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

/**
 * "Filtros": a button that opens the deck filter (deck-organizer), by name,
 * color, mana value, type and price. The button shows how many categories
 * are in use. The filter applies as it is changed; the menu closes on
 * Escape or a click outside it.
 */
export function FilterMenu({ filter, onFilterChange }: FilterMenuProps) {
  const nameRef = useRef<HTMLInputElement>(null);
  const { open, setOpen, rootRef, buttonRef, panelId, onKeyDown } = usePopover(() => nameRef.current?.focus());
  const count = activeFilterCount(filter);
  const set = (patch: Partial<DeckFilter>) => onFilterChange({ ...filter, ...patch });

  return (
    <div className="lmde-filter" ref={rootRef} onKeyDown={open ? onKeyDown : undefined}>
      <button
        ref={buttonRef}
        type="button"
        className={`lmde-filter__button${count > 0 ? " lmde-filter__button--active" : ""}`}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={count > 0 ? `Filtros (${count} em uso)` : "Filtros"}
        onClick={() => setOpen((o) => !o)}
      >
        <FilterIcon />
        Filtros
        {count > 0 && (
          <span className="lmde-filter__count" aria-hidden="true">
            {count}
          </span>
        )}
      </button>
      {open && (
        <div className="lmde-filter__panel" id={panelId} role="dialog" aria-label="Filtrar cartas do deck">
          {filter.chart && (
            <div className="lmde-filter__section">
              <span className="lmde-filter__heading">Gráfico</span>
              <div className="lmde-filter__chart">
                <span>
                  {filter.chart.label} ({filter.chart.cardIds.length} {filter.chart.cardIds.length === 1 ? "carta" : "cartas"})
                </span>
                <button
                  type="button"
                  className="lmde-filter__chart-clear"
                  aria-label={`Remover o filtro do gráfico: ${filter.chart.label}`}
                  onClick={() => set({ chart: undefined })}
                >
                  ✕
                </button>
              </div>
            </div>
          )}
          <label className="lmde-filter__section">
            <span className="lmde-filter__heading">Nome</span>
            <input
              ref={nameRef}
              type="search"
              className="lmde-filter__text"
              placeholder="Parte do nome, em inglês ou português"
              aria-label="Filtrar cartas do deck por nome"
              value={filter.name}
              onChange={(e) => set({ name: e.target.value })}
            />
          </label>

          <fieldset className="lmde-filter__section">
            <legend className="lmde-filter__heading">Cor</legend>
            <div className="lmde-filter__chips">
              {COLORS.map(({ color, label }) => (
                <button
                  key={color}
                  type="button"
                  className="lmde-filter__chip lmde-filter__chip--mana"
                  aria-pressed={filter.colors.includes(color)}
                  aria-label={label}
                  title={label}
                  onClick={() => set({ colors: toggle(filter.colors, color) })}
                >
                  <ManaCostIcons symbols={[color]} />
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="lmde-filter__section">
            <legend className="lmde-filter__heading">Custo de mana</legend>
            <div className="lmde-filter__chips">
              {CMC_VALUES.map((cmc) => (
                <button
                  key={cmc}
                  type="button"
                  className="lmde-filter__chip"
                  aria-pressed={filter.cmc.includes(cmc)}
                  aria-label={cmc === CMC_FILTER_MAX ? `Custo ${cmc} ou mais` : `Custo ${cmc}`}
                  onClick={() => set({ cmc: toggle(filter.cmc, cmc) })}
                >
                  {cmc === CMC_FILTER_MAX ? `${cmc}+` : cmc}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="lmde-filter__section">
            <legend className="lmde-filter__heading">Tipo</legend>
            <div className="lmde-filter__chips">
              {TYPE_ORDER.map((type: FilterType) => (
                <button
                  key={type}
                  type="button"
                  className="lmde-filter__chip"
                  aria-pressed={filter.types.includes(type)}
                  onClick={() => set({ types: toggle(filter.types, type) })}
                >
                  {TYPE_GROUP_LABELS[type]}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="lmde-filter__section">
            <legend className="lmde-filter__heading">Valor (R$)</legend>
            <div className="lmde-filter__range">
              <input
                type="text"
                inputMode="decimal"
                className="lmde-filter__text"
                placeholder="mín."
                aria-label="Valor mínimo, em reais"
                value={filter.priceMin}
                onChange={(e) => set({ priceMin: e.target.value })}
              />
              <span aria-hidden="true">até</span>
              <input
                type="text"
                inputMode="decimal"
                className="lmde-filter__text"
                placeholder="máx."
                aria-label="Valor máximo, em reais"
                value={filter.priceMax}
                onChange={(e) => set({ priceMax: e.target.value })}
              />
            </div>
          </fieldset>

          <div className="lmde-filter__footer">
            <button
              type="button"
              className="lmde-filter__clear"
              disabled={count === 0}
              onClick={() => onFilterChange(EMPTY_DECK_FILTER)}
            >
              Limpar filtros
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

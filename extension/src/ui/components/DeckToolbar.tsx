import { useRef, type ReactNode } from "react";
import type { GroupingAxis, SortAxis } from "../../lib/organizer/group-sort";
import type { DeckFilter } from "../../lib/organizer/deck-filter";
import { FilterMenu } from "./FilterMenu";
import type { ViewMode } from "./ZoneSection";
import { ChoiceMenu, OptionList, SegmentedControl, type Choice } from "./ChoiceControls";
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

/** The views, in the control's order (Moxfield's views), each with its icon. */
const VIEW_CHOICES: readonly Choice<ViewMode>[] = [
  { value: "list", label: "Texto", icon: <ViewModeIcon mode="list" /> },
  { value: "stacks", label: "Pilhas", icon: <ViewModeIcon mode="stacks" /> },
  { value: "visual", label: "Grade", icon: <ViewModeIcon mode="visual" /> },
  { value: "compact", label: "Grade Compacta", icon: <ViewModeIcon mode="compact" /> },
];

const choices = <T extends string>(labels: Record<T, string>): Choice<T>[] =>
  (Object.entries(labels) as [T, string][]).map(([value, label]) => ({ value, label }));
const GROUPING_CHOICES = choices(GROUPING_AXIS_LABELS);
const SORT_CHOICES = choices(SORT_AXIS_LABELS);

/** "Ordenar por" while some cards were reordered by hand. */
const MANUAL_ORDER_TEXT = "Ordem manual";
const MANUAL_ORDER_NOTE = "Você reordenou cartas à mão. Escolha uma ordenação, a atual inclusive, para reordenar.";

export interface DeckToolbarProps {
  filter: DeckFilter;
  onFilterChange(filter: DeckFilter): void;
  viewMode: ViewMode;
  onViewModeChange(mode: ViewMode): void;
  groupingAxis: GroupingAxis;
  onGroupingAxisChange(axis: GroupingAxis): void;
  sortAxis: SortAxis;
  /**
   * Called on every sort the user picks. While `customOrder` is set, that
   * includes the sort already active: picking it again reapplies it.
   */
  onSortAxisChange(axis: SortAxis): void;
  /**
   * Some cards were reordered by hand, so the order no longer follows the
   * sort: "Ordenar por" shows "Ordem manual" until a sort is picked.
   */
  customOrder?: boolean;
  /** Card search, at the row's right end (only on a deck the user can edit). */
  search?: ReactNode;
}

type ViewChoices = Pick<
  DeckToolbarProps,
  "viewMode" | "onViewModeChange" | "groupingAxis" | "onGroupingAxisChange" | "sortAxis" | "onSortAxisChange" | "customOrder"
>;

/** A view's icon: lines, offset stacks, a grid, a tighter grid. */
export function ViewModeIcon({ mode }: { mode: ViewMode }) {
  const props = { width: 16, height: 16, viewBox: "0 0 16 16", "aria-hidden": true, fill: "none", stroke: "currentColor", strokeWidth: 1.5 } as const;
  switch (mode) {
    case "list":
      return (
        <svg {...props} strokeLinecap="round">
          <path d="M2 3.5h12M2 8h12M2 12.5h12" />
        </svg>
      );
    case "stacks":
      return (
        <svg {...props} strokeLinejoin="round">
          <rect x="1.75" y="1.75" width="5.5" height="12.5" rx="1" />
          <rect x="8.75" y="1.75" width="5.5" height="12.5" rx="1" />
          <path d="M1.75 5h5.5M1.75 8.25h5.5M8.75 5h5.5" />
        </svg>
      );
    case "visual":
      return (
        <svg {...props} strokeLinejoin="round">
          <rect x="1.75" y="1.75" width="5" height="5" rx="1" />
          <rect x="9.25" y="1.75" width="5" height="5" rx="1" />
          <rect x="1.75" y="9.25" width="5" height="5" rx="1" />
          <rect x="9.25" y="9.25" width="5" height="5" rx="1" />
        </svg>
      );
    case "compact":
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
          {[1.5, 6.5, 11.5].flatMap((y) => [1.5, 6.5, 11.5].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="3" height="3" rx="0.5" />))}
        </svg>
      );
  }
}

export function GroupIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      <rect x="1.75" y="1.75" width="10.5" height="4" rx="1" />
      <rect x="1.75" y="8.25" width="10.5" height="4" rx="1" />
    </svg>
  );
}

export function SortIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12V2M1.75 4.25L4 2l2.25 2.25M10 2v10M7.75 9.75L10 12l2.25-2.25" />
    </svg>
  );
}

/**
 * "Visualização", "Agrupar por" and "Ordenar por" in the toolbar row: the
 * views as a segmented control (icons, each named in its tooltip), grouping
 * and sort as buttons that open a list. `ghost`: DeckSkeleton's placeholder,
 * sized like the real controls, that nothing can focus or press.
 */
export function ViewControlsRow(p: ViewChoices & { ghost?: boolean }) {
  // A placeholder keeps each piece's size inside a shimmering box.
  const place = (key: string, node: ReactNode) =>
    p.ghost ? (
      <span key={key} className="lmde-skeleton lmde-skeleton__ghost">
        {node}
      </span>
    ) : (
      node
    );
  const fieldClass = p.ghost ? "lmde-toolbar__view" : undefined;
  const menuClass = p.ghost ? undefined : "lmde-toolbar__view";
  const views = (
    <div className={`lmde-toolbar__view lmde-view-field`}>
      {place(
        "label",
        <span className="lmde-view-field__label" aria-hidden="true">
          Visualização
        </span>,
      )}
      {place(
        "control",
        <SegmentedControl label="Visualização" choices={VIEW_CHOICES} value={p.viewMode} onChange={p.onViewModeChange} ghost={p.ghost} />,
      )}
    </div>
  );
  const grouping = (
    <ChoiceMenu
      className={menuClass}
      label="Agrupar por"
      icon={<GroupIcon />}
      choices={GROUPING_CHOICES}
      value={p.groupingAxis}
      onPick={(axis) => {
        if (axis !== p.groupingAxis) p.onGroupingAxisChange(axis);
      }}
      ghost={p.ghost}
    />
  );
  const sort = (
    <ChoiceMenu
      className={menuClass}
      label="Ordenar por"
      icon={<SortIcon />}
      choices={SORT_CHOICES}
      value={p.sortAxis}
      valueText={p.customOrder ? MANUAL_ORDER_TEXT : undefined}
      note={p.customOrder ? MANUAL_ORDER_NOTE : undefined}
      onPick={(axis) => {
        // Picking the active sort again matters only to reapply it over a manual order.
        if (axis !== p.sortAxis || p.customOrder) p.onSortAxisChange(axis);
      }}
      ghost={p.ghost}
    />
  );
  return (
    <>
      {views}
      {p.ghost ? <span className={fieldClass}>{place("grouping", grouping)}</span> : grouping}
      {p.ghost ? <span className={fieldClass}>{place("sort", sort)}</span> : sort}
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
 * "Exibição": on phones, view, grouping and sort move into a menu beside
 * "Filtros", each under its name: the views as a segmented control with
 * their names, grouping and sort as lists. Wider screens show them in the
 * row instead (CSS picks one or the other).
 */
export function ViewMenu(p: ViewChoices) {
  const checkedViewRef = useRef<HTMLButtonElement | null>(null);
  const { open, setOpen, rootRef, buttonRef, panelId, onKeyDown } = usePopover(() => checkedViewRef.current?.focus());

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
          <div className="lmde-filter__section">
            <span className="lmde-filter__heading" aria-hidden="true">
              Visualização
            </span>
            <SegmentedControl
              label="Visualização"
              choices={VIEW_CHOICES}
              value={p.viewMode}
              onChange={p.onViewModeChange}
              showText
              checkedRef={checkedViewRef}
            />
          </div>
          <div className="lmde-filter__section">
            <span className="lmde-filter__heading" aria-hidden="true">
              Agrupar por
            </span>
            <OptionList
              label="Agrupar por"
              choices={GROUPING_CHOICES}
              value={p.groupingAxis}
              onPick={(axis) => {
                if (axis !== p.groupingAxis) p.onGroupingAxisChange(axis);
              }}
            />
          </div>
          <div className="lmde-filter__section">
            <span className="lmde-filter__heading" aria-hidden="true">
              Ordenar por
            </span>
            <OptionList
              label="Ordenar por"
              choices={SORT_CHOICES}
              value={p.sortAxis}
              note={p.customOrder ? MANUAL_ORDER_NOTE : undefined}
              onPick={(axis) => {
                if (axis !== p.sortAxis || p.customOrder) p.onSortAxisChange(axis);
              }}
            />
          </div>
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
      <ViewControlsRow {...p} />
      {p.search && <div className="lmde-toolbar__end">{p.search}</div>}
    </div>
  );
}

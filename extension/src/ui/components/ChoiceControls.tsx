import { useId, useRef, type KeyboardEvent, type MutableRefObject, type ReactNode, type RefObject } from "react";
import { usePopover } from "./use-popover";

// The toolbar's view controls, in place of native selects: a segmented
// control for few, often-used choices (Visualização) and a button that
// opens a list for the others (Agrupar por, Ordenar por). Both look like the
// "Filtros" button and work with mouse, touch and keyboard.

export interface Choice<T extends string> {
  value: T;
  label: string;
  /** Shown on its own in the toolbar, beside the label in menus. */
  icon?: ReactNode;
}

/** The index `key` moves focus to among `count` items, or undefined for other keys. Wraps around. */
function moveIndex(key: string, index: number, count: number, { horizontal }: { horizontal: boolean }): number | undefined {
  const next = horizontal ? ["ArrowRight", "ArrowDown"] : ["ArrowDown"];
  const previous = horizontal ? ["ArrowLeft", "ArrowUp"] : ["ArrowUp"];
  if (next.includes(key)) return (index + 1) % count;
  if (previous.includes(key)) return (index - 1 + count) % count;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  return undefined;
}

export interface SegmentedControlProps<T extends string> {
  /** The group's accessible name ("Visualização"). */
  label: string;
  choices: readonly Choice<T>[];
  value: T;
  onChange(value: T): void;
  /** Each choice's text beside its icon; otherwise the icon alone, with the text as its name and tooltip. */
  showText?: boolean;
  /** A placeholder (DeckSkeleton): nothing can be focused or pressed. */
  ghost?: boolean;
  className?: string;
  /** Set to the chosen option, to focus it. */
  checkedRef?: MutableRefObject<HTMLButtonElement | null>;
}

/**
 * Radio buttons drawn as one segmented control. The arrow keys move the
 * choice, as in any radio group; Tab enters at the chosen one.
 */
export function SegmentedControl<T extends string>(p: SegmentedControlProps<T>) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const to = moveIndex(event.key, index, p.choices.length, { horizontal: true });
    if (to === undefined) return;
    event.preventDefault();
    p.onChange(p.choices[to]!.value);
    refs.current[to]?.focus();
  }

  return (
    <div role="radiogroup" aria-label={p.label} className={`lmde-segmented${p.className ? ` ${p.className}` : ""}`}>
      {p.choices.map((choice, index) => {
        const checked = choice.value === p.value;
        return (
          <button
            key={choice.value}
            ref={(el) => {
              refs.current[index] = el;
              if (checked && p.checkedRef) p.checkedRef.current = el;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={p.showText ? undefined : choice.label}
            title={p.showText ? undefined : choice.label}
            tabIndex={p.ghost ? -1 : checked ? 0 : -1}
            disabled={p.ghost}
            className="lmde-segmented__option"
            onClick={() => p.onChange(choice.value)}
            onKeyDown={(e) => onKeyDown(e, index)}
          >
            {choice.icon}
            {p.showText && <span className="lmde-segmented__text">{choice.label}</span>}
          </button>
        );
      })}
    </div>
  );
}

export interface OptionListProps<T extends string> {
  /** The list's accessible name ("Ordenar por"). */
  label: string;
  choices: readonly Choice<T>[];
  value: T;
  /** Called on every pick, the current choice included. */
  onPick(value: T): void;
  /** A line above the options (the manual order's note). */
  note?: string;
  listRef?: RefObject<HTMLDivElement>;
}

/**
 * A single-choice list (ARIA listbox) whose options are buttons: the arrow
 * keys, Home and End move between them, and Enter, Space or a click picks
 * one, the current one included.
 */
export function OptionList<T extends string>(p: OptionListProps<T>) {
  const noteId = useId();

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const options = [...(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="option"]') ?? [])];
    const index = options.indexOf(event.target as HTMLButtonElement);
    if (index < 0) return;
    const to = moveIndex(event.key, index, options.length, { horizontal: false });
    if (to === undefined) return;
    event.preventDefault();
    options[to]?.focus();
  }

  return (
    <>
      {p.note && (
        <p id={noteId} className="lmde-choice__note">
          {p.note}
        </p>
      )}
      <div
        ref={p.listRef}
        role="listbox"
        aria-label={p.label}
        aria-describedby={p.note ? noteId : undefined}
        className="lmde-choice__list"
        onKeyDown={onKeyDown}
      >
        {p.choices.map((choice) => {
          const selected = choice.value === p.value;
          return (
            <button
              key={choice.value}
              type="button"
              role="option"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              className="lmde-choice__option"
              onClick={() => p.onPick(choice.value)}
            >
              <span className="lmde-choice__check" aria-hidden="true">
                {selected ? "✓" : ""}
              </span>
              {choice.icon}
              {choice.label}
            </button>
          );
        })}
      </div>
    </>
  );
}

/** Focuses the chosen option of the first listbox inside `root`. */
export function focusSelectedOption(root: HTMLElement | null) {
  root?.querySelector<HTMLButtonElement>('[role="option"][aria-selected="true"]')?.focus();
}

export interface ChoiceMenuProps<T extends string> {
  /** The control's name, shown in the button before the value ("Agrupar por"). */
  label: string;
  icon: ReactNode;
  choices: readonly Choice<T>[];
  value: T;
  /** Called on every pick, the current choice included. */
  onPick(value: T): void;
  /** Shown in the button in place of the chosen option's label ("Ordem manual"). */
  valueText?: string;
  /** A line above the options. */
  note?: string;
  /** A placeholder (DeckSkeleton): the button can't be focused or pressed. */
  ghost?: boolean;
  className?: string;
}

export function ChevronIcon() {
  return (
    <svg className="lmde-choice__chevron" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * A button in the "Filtros" style, with the control's name, its value and
 * a chevron, that opens an OptionList. A pick closes it and gives focus back
 * to the button; so do Escape, Tab out and a click outside. The arrow keys
 * open it from the button.
 */
export function ChoiceMenu<T extends string>(p: ChoiceMenuProps<T>) {
  const listRef = useRef<HTMLDivElement>(null);
  const { open, setOpen, rootRef, buttonRef, panelId, onKeyDown } = usePopover(() => focusSelectedOption(listRef.current));
  const shown = p.valueText ?? p.choices.find((c) => c.value === p.value)?.label ?? "";

  return (
    <div
      className={`lmde-filter lmde-choice${p.className ? ` ${p.className}` : ""}`}
      ref={rootRef}
      onKeyDown={open ? onKeyDown : undefined}
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="lmde-filter__button lmde-choice__button"
        aria-haspopup="listbox"
        aria-expanded={p.ghost ? undefined : open}
        aria-controls={open ? panelId : undefined}
        tabIndex={p.ghost ? -1 : undefined}
        disabled={p.ghost}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(event) => {
          if (!open && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        {p.icon}
        <span className="lmde-choice__name">{p.label}</span>
        <span className="lmde-choice__value">{shown}</span>
        <ChevronIcon />
      </button>
      {open && (
        <div className="lmde-filter__panel lmde-choice__panel" id={panelId}>
          <OptionList
            label={p.label}
            choices={p.choices}
            value={p.value}
            note={p.note}
            listRef={listRef}
            onPick={(value) => {
              setOpen(false);
              buttonRef.current?.focus();
              p.onPick(value);
            }}
          />
        </div>
      )}
    </div>
  );
}

import { useLayoutEffect, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import type { DeckCard } from "../../../lib/deck/types";
import { displayName, type NameLanguage } from "../../../lib/deck/display-name";
import type { SeriesInfo, SeriesKey } from "../../../lib/analytics/deck-stats";

/** What the tooltip of a bar or segment says. */
export interface TipContent {
  /** The part of the chart it describes; the same key as its ChartSelection. */
  key: string;
  title: string;
  /** Its count and share, e.g. "9 cartas · 41% do custo 2". */
  summary: string;
  /** A breakdown by series, for a whole column. */
  lines?: { label: string; value: number; color: string }[];
  cards: DeckCard[];
}

export interface ShownTip {
  anchor: HTMLElement;
  content: TipContent;
}

/** "1 carta", "9 cartas". */
export function cardsLabel(count: number): string {
  return `${count} ${count === 1 ? "carta" : "cartas"}`;
}

export function percent(part: number, whole: number): string {
  return `${whole ? Math.round((part / whole) * 100) : 0}%`;
}

export function copies(cards: DeckCard[]): number {
  return cards.reduce((n, c) => n + c.quantity, 0);
}

const MAX_TIP_CARDS = 8;

/**
 * The tooltip of the bar or segment under the pointer, under a finger or in
 * focus: its count, its share, and the cards it counts. It sits under the
 * anchor, inside the charts card, kept within the card's width.
 */
export function ChartTooltip({
  id,
  tip,
  containerRef,
  selected,
  nameLanguage,
}: {
  id: string;
  tip: ShownTip;
  containerRef: RefObject<HTMLElement | null>;
  selected: boolean;
  nameLanguage: NameLanguage;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<{ left: number; top: number }>();
  useLayoutEffect(() => {
    const container = containerRef.current;
    const element = ref.current;
    if (!container || !element) return;
    const box = container.getBoundingClientRect();
    const anchor = tip.anchor.getBoundingClientRect();
    const width = element.offsetWidth;
    const centered = anchor.left - box.left + anchor.width / 2 - width / 2;
    setPosition({
      left: Math.max(4, Math.min(centered, box.width - width - 4)),
      top: anchor.bottom - box.top + 6,
    });
  }, [tip, containerRef]);

  const { content } = tip;
  const sorted = [...content.cards].sort((a, b) => displayName(a, nameLanguage).localeCompare(displayName(b, nameLanguage)));
  const shown = sorted.slice(0, MAX_TIP_CARDS);
  return (
    <div
      ref={ref}
      id={id}
      role="tooltip"
      className="lmde-chart-tip"
      style={position ? { left: position.left, top: position.top } : { visibility: "hidden" }}
    >
      <div className="lmde-chart-tip__title">{content.title}</div>
      <div className="lmde-chart-tip__summary">{content.summary}</div>
      {content.lines && content.lines.length > 1 && (
        <ul className="lmde-chart-tip__lines">
          {content.lines.map((line) => (
            <li key={line.label}>
              <span className="lmde-chart-tip__swatch" style={{ background: line.color }} aria-hidden="true" />
              {line.label}: {line.value}
            </li>
          ))}
        </ul>
      )}
      {shown.length > 0 && (
        <ul className="lmde-chart-tip__cards">
          {shown.map((card) => (
            <li key={card.id}>
              {card.quantity} {displayName(card, nameLanguage)}
            </li>
          ))}
          {sorted.length > shown.length && <li className="lmde-chart-tip__more">e mais {sorted.length - shown.length}</li>}
        </ul>
      )}
      <div className="lmde-chart-tip__hint">{selected ? "Clique de novo para tirar o filtro" : "Clique para filtrar o deck"}</div>
    </div>
  );
}

/**
 * The legend: a button for each series the chart shows, to hide or show its
 * segments. Hiding one leaves the others' counts and shares.
 */
export function ChartLegend({
  series,
  hidden,
  onToggle,
}: {
  series: readonly SeriesInfo[];
  hidden: ReadonlySet<SeriesKey>;
  onToggle: (key: SeriesKey) => void;
}) {
  if (series.length === 0) return null;
  return (
    <div className="lmde-chart-legend" role="group" aria-label="Legenda: mostrar ou ocultar">
      {series.map((info) => (
        <button
          key={info.key}
          type="button"
          className="lmde-chart-legend__item"
          aria-pressed={!hidden.has(info.key)}
          title={hidden.has(info.key) ? `Mostrar ${info.label}` : `Ocultar ${info.label}`}
          onClick={() => onToggle(info.key)}
        >
          <span className="lmde-chart-legend__swatch" style={{ background: info.color }} aria-hidden="true" />
          {info.label}
        </button>
      ))}
    </div>
  );
}

/**
 * Arrow keys, Home and End move the focus between a chart's bars, which
 * are one stop for Tab (the one last focused).
 */
export function useRovingFocus(count: number) {
  const [current, setCurrent] = useState(0);
  const active = Math.min(current, Math.max(0, count - 1));
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next: number | undefined;
    if (event.key in keys) next = (active + keys[event.key]! + count) % count;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    if (next === undefined) return;
    event.preventDefault();
    setCurrent(next);
    event.currentTarget.querySelectorAll<HTMLElement>("[data-chart-item]")[next]?.focus();
  };
  return {
    onKeyDown,
    itemProps: (index: number) => ({
      "data-chart-item": "",
      tabIndex: index === active ? 0 : -1,
      onFocusCapture: () => setCurrent(index),
    }),
  };
}

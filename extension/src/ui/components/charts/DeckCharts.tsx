import { useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import type { DeckCard } from "../../../lib/deck/types";
import type { NameLanguage } from "../../../lib/deck/display-name";
import { EMPTY_DECK_FILTER, type ChartSelection, type DeckFilter } from "../../../lib/organizer/deck-filter";
import {
  COLOR_SERIES,
  KIND_SERIES,
  averageManaValue,
  colorBalance,
  manaCurve,
  typeBars,
  type SeriesInfo,
  type SeriesKey,
  type StatBar,
} from "../../../lib/analytics/deck-stats";
import { ManaCostIcons } from "../ManaCostIcons";
import { ChartLegend, ChartTooltip, cardsLabel, copies, percent, useRovingFocus, type ShownTip, type TipContent } from "./chart-kit";

export interface DeckChartsProps {
  cards: DeckCard[];
  nameLanguage?: NameLanguage;
  /** The deck filter: a click on a bar or segment filters the deck by its cards; a second click clears it. */
  filter?: DeckFilter;
  onFilterChange?: (filter: DeckFilter) => void;
}

type Tab = "curve" | "colors" | "types";
const TABS: { id: Tab; label: string }[] = [
  { id: "curve", label: "Curva" },
  { id: "colors", label: "Cores" },
  { id: "types", label: "Tipos" },
];

const ALL_SERIES: readonly SeriesInfo[] = [...COLOR_SERIES, ...KIND_SERIES];
const seriesInfo = (key: SeriesKey) => ALL_SERIES.find((s) => s.key === key)!;

/** What a chart needs to show its tooltip and filter the deck. */
interface ChartHost {
  hidden: ReadonlySet<SeriesKey>;
  toggleSeries: (key: SeriesKey) => void;
  /** Shows the tooltip; `keep` leaves one already shown for this anchor (focus after a press on a segment). */
  show: (anchor: HTMLElement, content: TipContent, keep?: boolean) => void;
  hide: () => void;
  select: (selection: ChartSelection) => void;
  selectedKey: string | undefined;
  tipId: string | undefined;
  shownKey: string | undefined;
}

/**
 * The deck's charts (deck-analytics), one at a time behind tabs so the side
 * column still fits beside the deck list:
 *
 * - Curva: the mana curve, each column stacked by color (or by permanents
 *   and spells), with the average mana value with and without lands;
 * - Cores: each color's share of the mana symbols in the costs beside its
 *   share of the mana sources;
 * - Tipos: the types, each bar stacked by color.
 *
 * As on Moxfield and Archidekt, every bar and segment shows its count, its
 * share and its cards (hover, touch or keyboard), and a click filters the
 * deck by its cards (the deck filter's "Gráfico" category). The legend
 * hides or shows a series.
 */
export function DeckCharts({ cards, nameLanguage = "en", filter = EMPTY_DECK_FILTER, onFilterChange }: DeckChartsProps) {
  const [tab, setTab] = useState<Tab>("curve");
  const [hidden, setHidden] = useState<ReadonlySet<SeriesKey>>(new Set());
  const [tip, setTip] = useState<ShownTip>();
  const rootRef = useRef<HTMLElement>(null);
  const tipId = useId();
  const tabsId = useId();

  const host: ChartHost = {
    hidden,
    toggleSeries: (key) =>
      setHidden((current) => {
        const next = new Set(current);
        if (!next.delete(key)) next.add(key);
        return next;
      }),
    show: (anchor, content, keep) =>
      setTip((current) =>
        current?.anchor === anchor && (keep || current.content.key === content.key) ? current : { anchor, content },
      ),
    hide: () => setTip(undefined),
    select: (selection) => {
      if (!onFilterChange) return;
      onFilterChange({ ...filter, chart: filter.chart?.key === selection.key ? undefined : selection });
    },
    selectedKey: filter.chart?.key,
    tipId: tip ? tipId : undefined,
    shownKey: tip?.content.key,
  };

  const hasCards = cards.some((c) => c.zone === "mainDeck" && c.enrichment);
  const onTabKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const index = TABS.findIndex((t) => t.id === tab);
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const nextIndex = (index + step + TABS.length) % TABS.length;
    setTab(TABS[nextIndex]!.id);
    setTip(undefined);
    event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")[nextIndex]?.focus();
  };

  return (
    <section
      className="lmde-charts"
      aria-label="Gráficos do Main Deck"
      ref={rootRef}
      onKeyDown={(event) => {
        if (event.key === "Escape" && tip) setTip(undefined);
      }}
    >
      <div className="lmde-charts__tabs" role="tablist" aria-label="Gráfico" onKeyDown={onTabKeyDown}>
        {TABS.map((t) => (
          <button
            key={t.id}
            id={`${tabsId}-${t.id}`}
            type="button"
            role="tab"
            className="lmde-charts__tab"
            aria-selected={tab === t.id}
            aria-controls={`${tabsId}-panel`}
            tabIndex={tab === t.id ? 0 : -1}
            onClick={() => {
              setTab(t.id);
              setTip(undefined);
            }}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="lmde-charts__panel" id={`${tabsId}-panel`} role="tabpanel" aria-labelledby={`${tabsId}-${tab}`}>
        {!hasCards ? (
          <p className="lmde-chart__empty">Ainda sem cartas no Main Deck</p>
        ) : tab === "curve" ? (
          <ManaCurveChart cards={cards} host={host} />
        ) : tab === "colors" ? (
          <ColorBalanceChart cards={cards} host={host} />
        ) : (
          <TypeChart cards={cards} host={host} />
        )}
      </div>
      {filter.chart && onFilterChange && (
        <div className="lmde-charts__filter" role="status">
          <span>
            Filtrando: {filter.chart.label} ({cardsLabel(filter.chart.cardIds.length)})
          </span>
          <button type="button" className="lmde-charts__filter-clear" onClick={() => onFilterChange({ ...filter, chart: undefined })}>
            Limpar
          </button>
        </div>
      )}
      {tip && (
        <ChartTooltip id={tipId} tip={tip} containerRef={rootRef} selected={tip.content.key === filter.chart?.key} nameLanguage={nameLanguage} />
      )}
    </section>
  );
}

function selectionOf(content: TipContent): ChartSelection {
  return { key: content.key, label: content.title, cardIds: content.cards.map((c) => c.id) };
}

/** The props every bar and segment share: tooltip on hover, touch and focus, filter on click. */
function barProps(host: ChartHost, barContent: TipContent, segmentContent: (series: string) => TipContent | undefined) {
  const contentAt = (target: EventTarget) => {
    const series = target instanceof Element ? target.closest<HTMLElement>("[data-series]")?.dataset.series : undefined;
    return (series && segmentContent(series)) || barContent;
  };
  const showAt = (event: PointerEvent<HTMLElement>) => host.show(event.currentTarget, contentAt(event.target));
  return {
    type: "button" as const,
    "aria-pressed": host.selectedKey === barContent.key,
    "aria-describedby": host.shownKey === barContent.key ? host.tipId : undefined,
    onPointerMove: showAt,
    onPointerDown: showAt,
    onPointerLeave: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType === "mouse" && document.activeElement !== event.currentTarget) host.hide();
    },
    onFocus: (event: { currentTarget: HTMLElement }) => host.show(event.currentTarget, barContent, true),
    onBlur: () => host.hide(),
    onClick: (event: { target: EventTarget }) => host.select(selectionOf(contentAt(event.target))),
  };
}

function visibleSegments(bar: StatBar, hidden: ReadonlySet<SeriesKey>) {
  return bar.segments.filter((s) => !hidden.has(s.series));
}

function visibleTotal(bar: StatBar, hidden: ReadonlySet<SeriesKey>) {
  return visibleSegments(bar, hidden).reduce((n, s) => n + s.count, 0);
}

function seriesIn(bars: StatBar[], order: readonly SeriesInfo[]): SeriesInfo[] {
  return order.filter((info) => bars.some((bar) => bar.segments.some((s) => s.series === info.key)));
}

/** "2,59". */
function decimal(value: number): string {
  return value.toFixed(2).replace(".", ",");
}

/** A bar's tooltip and its segments' tooltips. */
function contents(bar: StatBar, hidden: ReadonlySet<SeriesKey>, key: string, title: string, share: string) {
  const segments = visibleSegments(bar, hidden);
  const total = visibleTotal(bar, hidden);
  const barContent: TipContent = {
    key,
    title,
    summary: `${cardsLabel(total)} · ${share}`,
    lines: segments.map((s) => ({ label: seriesInfo(s.series).label, value: s.count, color: seriesInfo(s.series).color })),
    cards: segments.flatMap((s) => s.cards),
  };
  const segmentContent = (series: string): TipContent | undefined => {
    const segment = segments.find((s) => s.series === series);
    if (!segment) return undefined;
    return {
      key: `${key}:${series}`,
      title: `${title} · ${seriesInfo(segment.series).label}`,
      summary: `${cardsLabel(segment.count)} · ${percent(segment.count, total)} de ${title.toLowerCase()}`,
      cards: segment.cards,
    };
  };
  return { barContent, segmentContent, segments, total };
}

function Segments({ segments, total, vertical }: { segments: StatBar["segments"]; total: number; vertical: boolean }) {
  return (
    <>
      {segments.map((s) => (
        <span
          key={s.series}
          data-series={s.series}
          className="lmde-chart-seg"
          style={{ [vertical ? "height" : "width"]: `${(s.count / total) * 100}%`, background: seriesInfo(s.series).color }}
        />
      ))}
    </>
  );
}

function ManaCurveChart({ cards, host }: { cards: DeckCard[]; host: ChartHost }) {
  const [split, setSplit] = useState<"color" | "kind">("color");
  const bars = manaCurve(cards, split);
  const average = averageManaValue(cards);
  const totals = bars.map((bar) => visibleTotal(bar, host.hidden));
  const max = Math.max(1, ...totals);
  const all = totals.reduce((n, t) => n + t, 0);
  const roving = useRovingFocus(bars.length);

  return (
    <div className="lmde-chart">
      {average && (
        <p className="lmde-chart__summary">
          Custo médio <strong>{decimal(average.withoutLands)}</strong> · {decimal(average.withLands)} com terrenos
        </p>
      )}
      <div className="lmde-chart__switch" role="radiogroup" aria-label="Dividir as colunas por">
        {(
          [
            ["color", "Cor"],
            ["kind", "Permanente/mágica"],
          ] as const
        ).map(([value, label]) => (
          <button key={value} type="button" role="radio" aria-checked={split === value} onClick={() => setSplit(value)}>
            {label}
          </button>
        ))}
      </div>
      <div className="lmde-curve" role="group" aria-label="Curva de mana: cartas por custo, sem os terrenos" onKeyDown={roving.onKeyDown}>
        {bars.map((bar, index) => {
          const { barContent, segmentContent, segments, total } = contents(
            bar,
            host.hidden,
            `curve:${split}:${bar.key}`,
            `Custo ${bar.label}`,
            `${percent(totals[index]!, all)} das mágicas`,
          );
          const breakdown = segments.map((s) => `${seriesInfo(s.series).label} ${s.count}`).join(", ");
          return (
            <button
              key={bar.key}
              className="lmde-curve__col"
              aria-label={`Custo ${bar.label}: ${cardsLabel(total)}${breakdown ? ` (${breakdown})` : ""}`}
              {...roving.itemProps(index)}
              {...barProps(host, barContent, segmentContent)}
            >
              <span className="lmde-curve__plot">
                <span className="lmde-curve__count" aria-hidden="true">
                  {total || ""}
                </span>
                <span className="lmde-curve__stack" style={{ height: `${(total / max) * 100}%` }}>
                  <Segments segments={segments} total={total} vertical />
                </span>
              </span>
              <span className="lmde-curve__label" aria-hidden="true">
                {bar.label}
              </span>
            </button>
          );
        })}
      </div>
      <ChartLegend series={seriesIn(bars, split === "color" ? COLOR_SERIES : KIND_SERIES)} hidden={host.hidden} onToggle={host.toggleSeries} />
    </div>
  );
}

function TypeChart({ cards, host }: { cards: DeckCard[]; host: ChartHost }) {
  const bars = typeBars(cards);
  const totals = bars.map((bar) => visibleTotal(bar, host.hidden));
  const max = Math.max(1, ...totals);
  const all = totals.reduce((n, t) => n + t, 0);
  const roving = useRovingFocus(bars.length);

  return (
    <div className="lmde-chart">
      <div className="lmde-hbars" role="group" aria-label="Cartas por tipo" onKeyDown={roving.onKeyDown}>
        {bars.map((bar, index) => {
          const { barContent, segmentContent, segments, total } = contents(
            bar,
            host.hidden,
            `type:${bar.key}`,
            bar.label,
            `${percent(totals[index]!, all)} do deck`,
          );
          const breakdown = segments.map((s) => `${seriesInfo(s.series).label} ${s.count}`).join(", ");
          return (
            <button
              key={bar.key}
              className="lmde-hbars__row"
              aria-label={`${bar.label}: ${cardsLabel(total)}${breakdown ? ` (${breakdown})` : ""}`}
              {...roving.itemProps(index)}
              {...barProps(host, barContent, segmentContent)}
            >
              <span className="lmde-hbars__label" aria-hidden="true">
                {bar.label}
              </span>
              <span className="lmde-hbars__track">
                <span className="lmde-hbars__stack" style={{ width: `${(total / max) * 100}%` }}>
                  <Segments segments={segments} total={total} vertical={false} />
                </span>
              </span>
              <span className="lmde-hbars__count" aria-hidden="true">
                {total}
              </span>
            </button>
          );
        })}
      </div>
      <ChartLegend series={seriesIn(bars, COLOR_SERIES)} hidden={host.hidden} onToggle={host.toggleSeries} />
    </div>
  );
}

function ColorBalanceChart({ cards, host }: { cards: DeckCard[]; host: ChartHost }) {
  const { rows, unknownSources } = colorBalance(cards);
  const roving = useRovingFocus(rows.length * 2);
  const pipTotal = rows.reduce((n, r) => n + r.pips, 0);
  const sourceTotal = rows.reduce((n, r) => n + r.sources, 0);
  const bar = (index: number, content: TipContent, share: number, color: string, kind: "pips" | "sources", aria: string): ReactNode => (
    <button
      className={`lmde-balance__bar lmde-balance__bar--${kind}`}
      aria-label={aria}
      {...roving.itemProps(index)}
      {...barProps(host, content, () => undefined)}
    >
      <span className="lmde-hbars__track">
        <span className="lmde-balance__fill" style={{ width: `${share * 100}%`, color }} />
      </span>
      <span className="lmde-hbars__count" aria-hidden="true">
        {Math.round(share * 100)}%
      </span>
    </button>
  );

  if (rows.length === 0) return <p className="lmde-chart__empty">Nenhum símbolo de mana nem fonte de mana no Main Deck</p>;
  return (
    <div className="lmde-chart">
      <p className="lmde-chart__summary lmde-balance__key" title="Cada cor: sua parte dos símbolos de mana nos custos e sua parte das fontes de mana do deck">
        <span>
          <span className="lmde-balance__swatch lmde-balance__swatch--pips" aria-hidden="true" />
          Custos
        </span>
        <span>
          <span className="lmde-balance__swatch lmde-balance__swatch--sources" aria-hidden="true" />
          Fontes
        </span>
      </p>
      <div className="lmde-balance" role="group" aria-label="Custo e fontes de mana por cor" onKeyDown={roving.onKeyDown}>
        {rows.map((row, index) => {
          const color = seriesInfo(row.color).color;
          const pips: TipContent = {
            key: `pips:${row.color}`,
            title: `Custo ${row.label.toLowerCase()}`,
            summary: `${row.pips} ${row.pips === 1 ? "símbolo" : "símbolos"} · ${percent(row.pips, pipTotal)} dos símbolos · ${cardsLabel(copies(row.pipCards))}`,
            cards: row.pipCards,
          };
          const sources: TipContent = {
            key: `sources:${row.color}`,
            title: `Fontes de ${row.label.toLowerCase()}`,
            summary: `${cardsLabel(row.sources)} · ${percent(row.sources, sourceTotal)} das fontes`,
            cards: row.sourceCards,
          };
          return (
            <div key={row.color} className="lmde-balance__row">
              <span className="lmde-balance__color" title={row.label}>
                <ManaCostIcons symbols={[row.color]} />
                <span className="lmde-balance__name">{row.label}</span>
              </span>
              <span className="lmde-balance__bars">
                {bar(index * 2, pips, row.pipShare, color, "pips", `${row.label}: ${percent(row.pips, pipTotal)} dos símbolos de mana (${row.pips})`)}
                {bar(index * 2 + 1, sources, row.sourceShare, color, "sources", `${row.label}: ${percent(row.sources, sourceTotal)} das fontes de mana (${row.sources})`)}
              </span>
            </div>
          );
        })}
      </div>
      {unknownSources > 0 && (
        <p className="lmde-chart__note">
          {unknownSources} {unknownSources === 1 ? "terreno ainda sem dados de mana" : "terrenos ainda sem dados de mana"}
        </p>
      )}
    </div>
  );
}

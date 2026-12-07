import type { DeckCard } from "../../../lib/deck/types";
import { manaCurveBuckets, colorBuckets, typeBuckets } from "../../../lib/analytics/bucket-counts";
import { BarChart } from "./BarChart";

export interface DeckChartsProps {
  cards: DeckCard[];
}

/**
 * Curva de Mana, Cor and Tipo in one compact card, so the side column (the
 * card preview and these charts) fits in the viewport without scrolling.
 */
export function DeckCharts({ cards }: DeckChartsProps) {
  return (
    <section className="lmde-charts" aria-label="Gráficos do Main Deck">
      <BarChart title="Curva de Mana" buckets={manaCurveBuckets(cards)} />
      <BarChart title="Cor" buckets={colorBuckets(cards)} />
      <BarChart title="Tipo" buckets={typeBuckets(cards)} />
    </section>
  );
}

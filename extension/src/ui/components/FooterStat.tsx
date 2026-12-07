export interface FooterStatProps {
  /** The figure, already formatted ("R$123,45", "60"). */
  amount: string;
  /** What it is ("valor total", "cartas"). */
  label: string;
  /** An extra line, e.g. how many cards have no price. */
  note?: string;
}

/**
 * A total the footer shows without checking it (all-ligamagic-formats): the
 * deck's value or card count in a format with no cap. Same type as the
 * gauges' figures, without a dial or an over-cap state.
 */
export function FooterStat({ amount, label, note }: FooterStatProps) {
  return (
    <div className="lmde-gauge lmde-stat">
      <div className="lmde-gauge__body">
        <div className="lmde-gauge__amount">{amount}</div>
        <div className="lmde-gauge__cap">{label}</div>
        {note && <div className="lmde-gauge__incomplete-note">{note}</div>}
      </div>
    </div>
  );
}

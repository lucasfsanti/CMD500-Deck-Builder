import type { LegalityResult } from "../../lib/legality/check-legality";
import { commander500DuelBanlistAsOf } from "../../lib/banlist/commander-500-duel";
import type { FormatRules } from "../../lib/format/formats";

export interface LegalitySummaryProps {
  legality: LegalityResult;
  format: FormatRules;
}

/**
 * Duel Commander 500 legality comes from the bundled dataset, whose
 * currency the user can't otherwise see — card-data-service requires
 * showing its "as of" date alongside the legality results.
 */
function DuelBanlistAsOf() {
  return (
    <span className="lmde-legality__as-of">
      Lista de banidos do Duel atualizada em {commander500DuelBanlistAsOf}
    </span>
  );
}

export function LegalitySummary({ legality, format }: LegalitySummaryProps) {
  const showAsOf = format.legality.kind === "duel500-banlist";

  if (legality.status === "unchecked") {
    return (
      <div className="lmde-legality lmde-legality--unchecked">
        <span className="lmde-legality__dot" aria-hidden="true" />
        Legalidade não verificada neste formato
      </div>
    );
  }

  if (legality.status === "unknown") {
    return (
      <div className="lmde-legality lmde-legality--unknown">
        <span className="lmde-legality__dot" aria-hidden="true" />
        Não foi possível verificar a legalidade — o Scryfall está inacessível
      </div>
    );
  }

  const count = legality.illegalCardIds.size;
  if (count === 0) {
    return (
      <div className="lmde-legality">
        <span className="lmde-legality__dot" aria-hidden="true" />
        Nenhuma carta ilegal
        {showAsOf && <DuelBanlistAsOf />}
      </div>
    );
  }

  return (
    <div className="lmde-legality lmde-legality--illegal">
      <span className="lmde-legality__dot" aria-hidden="true" />
      {count} {count === 1 ? "carta ilegal" : "cartas ilegais"}
      {showAsOf && <DuelBanlistAsOf />}
    </div>
  );
}

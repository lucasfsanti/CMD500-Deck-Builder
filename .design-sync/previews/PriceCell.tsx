import { PriceCell } from "ligamagic-deckbuilder-enhancer-design-system";
import { solRing, mysticConfluence, timeWalk } from "./_fixtures";

export function Default() {
  return <PriceCell card={solRing} name={solRing.name} className="lmde-card__price" />;
}

export function Editable() {
  return (
    <PriceCell
      card={solRing}
      name={solRing.name}
      className="lmde-card__price"
      onPriceChange={() => {}}
    />
  );
}

export function UnknownPrice() {
  return (
    <PriceCell
      card={mysticConfluence}
      name={mysticConfluence.name}
      className="lmde-card__price"
      onPriceChange={() => {}}
    />
  );
}

export function OverBudget() {
  return (
    <PriceCell
      card={timeWalk}
      name={timeWalk.name}
      className="lmde-card__price"
      overBudget
      title="Conta para o deck estar acima do limite de R$500"
      onPriceChange={() => {}}
    />
  );
}

export function TileVariant() {
  return (
    <PriceCell card={solRing} name={solRing.name} className="lmde-tile__price" as="div" onPriceChange={() => {}} />
  );
}

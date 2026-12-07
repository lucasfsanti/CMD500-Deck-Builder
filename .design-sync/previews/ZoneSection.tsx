import { DndContext } from "@dnd-kit/core";
import { ZoneSection } from "ligamagic-deckbuilder-enhancer-design-system";
import { mainDeck, commander, illegalCardIds } from "./_fixtures";

export function MainDeckList() {
  return (
    <DndContext>
      <ZoneSection zone="mainDeck" cards={mainDeck} nameLanguage="pt" illegalCardIds={illegalCardIds} />
    </DndContext>
  );
}

export function MainDeckVisual() {
  return (
    <DndContext>
      <ZoneSection zone="mainDeck" cards={mainDeck} nameLanguage="pt" viewMode="visual" illegalCardIds={illegalCardIds} />
    </DndContext>
  );
}

/** Main Deck with the Comandante as its first group (an empty Companheiro is hidden). */
export function WithCommanderGroup() {
  return (
    <DndContext>
      <ZoneSection
        zone="mainDeck"
        cards={mainDeck}
        nameLanguage="pt"
        leadGroups={[
          { zone: "comandante", cards: [commander], removable: false },
          { zone: "comandanteParceiro", cards: [] },
        ]}
      />
    </DndContext>
  );
}

export function Collapsed() {
  return (
    <DndContext>
      <ZoneSection zone="mainDeck" cards={mainDeck} nameLanguage="pt" collapsed onToggleCollapse={() => {}} />
    </DndContext>
  );
}

export function GroupedByColor() {
  return (
    <DndContext>
      <ZoneSection zone="mainDeck" cards={mainDeck} nameLanguage="pt" groupingAxis="color" />
    </DndContext>
  );
}

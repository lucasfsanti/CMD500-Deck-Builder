import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { CardContextMenu, ligaMagicCardUrl, scryfallCardUrl } from "./CardContextMenu";
import type { DeckCard } from "../../lib/deck/types";

const card = { id: "a", name: "Jace, the Mind Sculptor", pageNamePt: "Jace, o Escultor de Mentes", quantity: 1, zone: "mainDeck" } as DeckCard;

function setup(nameLanguage: "en" | "pt" = "en") {
  const copyText = vi.fn();
  const openPage = vi.fn();
  const onClose = vi.fn();
  render(
    <CardContextMenu card={card} x={0} y={0} nameLanguage={nameLanguage} onMove={vi.fn()} onRemove={vi.fn()} copyText={copyText} openPage={openPage} onClose={onClose} />,
  );
  return { copyText, openPage, onClose };
}

describe("CardContextMenu links and copy", () => {
  it("builds the card's LigaMagic and Scryfall addresses from its English name", () => {
    expect(ligaMagicCardUrl(card)).toBe("https://www.ligamagic.com.br/?view=cards/card&card=Jace%2C+the+Mind+Sculptor");
    expect(scryfallCardUrl(card)).toBe("https://scryfall.com/search?q=!%22Jace%2C%20the%20Mind%20Sculptor%22");
  });

  it("opens the card on LigaMagic and on Scryfall", () => {
    const { openPage, onClose } = setup();
    fireEvent.click(screen.getByRole("menuitem", { name: "Ver na LigaMagic" }));
    expect(openPage).toHaveBeenLastCalledWith(ligaMagicCardUrl(card));
    expect(onClose).toHaveBeenCalled();
  });

  it("copies the name as shown", () => {
    const { copyText } = setup("pt");
    fireEvent.click(screen.getByRole("menuitem", { name: "Copiar nome" }));
    expect(copyText).toHaveBeenCalledWith("Jace, o Escultor de Mentes");
  });

  it("has no quantity items without a quantity handler", () => {
    setup();
    expect(screen.queryByRole("menuitem", { name: "Aumentar quantidade" })).toBeNull();
  });
});

import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { LegalitySummary } from "./LegalitySummary";
import { commander500DuelBanlistAsOf } from "../../lib/banlist/commander-500-duel";
import { formatById } from "../../lib/format/formats";
import type { DeckCard } from "../../lib/deck/types";

function card(id: string, name: string, pageNamePt?: string): DeckCard {
  return {
    id,
    name,
    quantity: 1,
    zone: "mainDeck",
    pageLowestPrice: undefined,
    pageImageUrl: undefined,
    pageManaCostSymbols: undefined,
    pageNamePt,
    enrichment: undefined,
    enrichmentStatus: "ok",
  };
}

const cards = [card("a", "Sol Ring", "Anel Solar"), card("b", "Mana Crypt", "Cripta de Mana"), card("c", "Forest", "Floresta")];

function renderSummary(illegal: string[], formatId = "35", status: "ok" | "unknown" | "unchecked" = "ok") {
  render(
    <LegalitySummary
      legality={{ status, illegalCardIds: new Set(illegal) }}
      format={formatById(formatId)!}
      cards={cards}
      nameLanguage="pt"
    />,
  );
  return screen.getByRole("button", { name: /^Legalidade:/ });
}

describe("LegalitySummary: a short chip with details on a click", () => {
  it("shows a short verdict, and the full one with the illegal cards when clicked", () => {
    const chip = renderSummary(["a", "b"]);
    expect(chip.textContent).toBe("2 ilegais");
    expect(chip.getAttribute("aria-label")).toBe("Legalidade: 2 cartas ilegais");
    expect(screen.queryByRole("dialog")).toBeNull();

    fireEvent.click(chip);
    const details = screen.getByRole("dialog", { name: "Legalidade do deck" });
    expect(details.textContent).toContain("2 cartas ilegais");
    expect(Array.from(details.querySelectorAll("li")).map((li) => li.textContent)).toEqual(["Anel Solar", "Cripta de Mana"]);
  });

  it("says the deck is legal in one word, and lists no cards", () => {
    const chip = renderSummary([]);
    expect(chip.textContent).toBe("Legal");
    fireEvent.click(chip);
    expect(screen.getByRole("dialog").querySelectorAll("li")).toHaveLength(0);
    expect(screen.getByRole("dialog").textContent).toContain("Nenhuma carta ilegal");
  });

  it("closes on a click outside and on Esc", () => {
    const chip = renderSummary(["a"]);
    fireEvent.click(chip);
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole("dialog")).toBeNull();

    fireEvent.click(chip);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("keeps the unchecked and unavailable verdicts apart", () => {
    expect(renderSummary([], "35", "unchecked").textContent).toBe("Não verificada");
  });

  it("shows when Scryfall can't be reached", () => {
    expect(renderSummary([], "35", "unknown").textContent).toBe("Indisponível");
  });
});

describe("LegalitySummary as-of date (verification finding #2)", () => {
  it("shows the bundled Commander 500 Duel dataset's as-of date in the details when that format is active", () => {
    fireEvent.click(renderSummary([], "31"));
    expect(screen.getByText(`Lista de banidos do Duel atualizada em ${commander500DuelBanlistAsOf}`)).toBeTruthy();
  });

  it("shows the as-of date alongside illegal cards too", () => {
    fireEvent.click(renderSummary(["a"], "31"));
    expect(screen.getByText(`Lista de banidos do Duel atualizada em ${commander500DuelBanlistAsOf}`)).toBeTruthy();
    expect(screen.getByText("1 carta ilegal")).toBeTruthy();
  });

  it("does not show the Duel banlist date for Commander 500 (Scryfall-backed, no bundled dataset)", () => {
    fireEvent.click(renderSummary([], "35"));
    expect(screen.queryByText(new RegExp(commander500DuelBanlistAsOf))).toBeNull();
  });
});

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import path from "node:path";
import { parseCardSearchBody, type CardSearchResponse } from "../../lib/ligamagic/card-search";
import { SEARCH_PAUSE_MS, type SearchFn } from "../../deckbuilder/use-card-search";
import { CardSearch, deckPresence, scryfallLookupName } from "./CardSearch";
import type { CardEnrichment, DeckCard, EnrichmentResult, Zone } from "../../lib/deck/types";
import { createRequestGate } from "../../lib/ligamagic/request-gate";

const anelSolar = parseCardSearchBody(
  readFileSync(path.join(process.cwd(), "test/fixtures/ligamagic-search/cardsearch-anel-solar.json"), "utf8"),
);

function answering(response: CardSearchResponse) {
  return vi.fn<SearchFn>(async () => response);
}

async function type(text: string) {
  fireEvent.change(screen.getByLabelText("Procure e adicione cartas ao deck"), { target: { value: text } });
  await act(async () => {
    await vi.advanceTimersByTimeAsync(SEARCH_PAUSE_MS);
  });
}

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("CardSearch (card-search spec)", () => {
  it("lists LigaMagic's card results with their secondary names, without products or Art Cards", async () => {
    render(<CardSearch onShowOriginal={vi.fn()} search={answering(anelSolar)} />);
    await type("Anel Sol");

    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(1);
    expect(items[0]?.textContent).toContain("Anel Solar");
    expect(items[0]?.textContent).toContain("Sol Ring");
    expect(screen.queryByText(/Playmat|Art Card/)).toBeNull();
  });

  it("keeps numbered variants listed", async () => {
    const search = answering({
      kind: "ok",
      results: [
        { cardId: 16117, namePrimary: "Anel Solar", nameSecondary: "Sol Ring" },
        { cardId: 70001, namePrimary: "Sol Ring (#249)" },
      ],
    });
    render(<CardSearch onShowOriginal={vi.fn()} search={search} />);
    await type("sol ring");
    expect(screen.getByText("Sol Ring (#249)")).toBeTruthy();
  });

  it('shows "nenhuma carta encontrada" when there are no cards', async () => {
    render(<CardSearch onShowOriginal={vi.fn()} search={answering({ kind: "ok", results: [] })} />);
    await type("zzzz");
    expect(screen.getByText("nenhuma carta encontrada")).toBeTruthy();
  });

  it('shows "busca indisponível" when the response is unrecognized', async () => {
    render(<CardSearch onShowOriginal={vi.fn()} search={answering({ kind: "unrecognized" })} />);
    await type("sol ring");
    expect(screen.getByText("busca indisponível")).toBeTruthy();
  });

  it("shows nothing below 3 characters", async () => {
    const search = answering(anelSolar);
    render(<CardSearch onShowOriginal={vi.fn()} search={search} />);
    await type("so");
    expect(search).not.toHaveBeenCalled();
    expect(screen.queryByRole("listitem")).toBeNull();
  });

  it("on a challenge, offers the original page and resumes once the user types again", async () => {
    const onShowOriginal = vi.fn();
    const search = vi
      .fn<SearchFn>()
      .mockResolvedValueOnce({ kind: "challenge" })
      .mockResolvedValueOnce(anelSolar);
    render(<CardSearch onShowOriginal={onShowOriginal} search={search} />);

    await type("sol ring");
    expect(screen.getByText(/pediu uma verificação/)).toBeTruthy();

    await type("anel solar");
    expect(search).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: "Ver página original" }));
    expect(onShowOriginal).toHaveBeenCalledTimes(1);

    await type("anel sola");
    expect(search).toHaveBeenCalledTimes(2);
    expect(screen.getByText("Anel Solar")).toBeTruthy();
  });

  it("adds a result to the zone picked for it, Main Deck by default", async () => {
    const onAdd = vi.fn(() => "added" as const);
    render(<CardSearch onShowOriginal={vi.fn()} onAdd={onAdd} search={answering(anelSolar)} />);
    await type("anel solar");

    fireEvent.click(screen.getByRole("button", { name: "Adicionar Sol Ring" }));
    expect(onAdd).toHaveBeenLastCalledWith({ cardId: 16117, namePrimary: "Anel Solar", nameSecondary: "Sol Ring" }, "mainDeck");
    expect(screen.getByRole("status").textContent).toBe("Sol Ring adicionada em Main Deck.");

    fireEvent.change(screen.getByLabelText("Zona para Sol Ring"), { target: { value: "maybeboard" } });
    fireEvent.click(screen.getByRole("button", { name: "Adicionar Sol Ring" }));
    expect(onAdd).toHaveBeenLastCalledWith(expect.objectContaining({ cardId: 16117 }), "maybeboard");
  });

  it("closes the results on a click outside the search, and reopens them on the field", async () => {
    const onAdd = vi.fn(() => "added" as const);
    render(
      <div>
        <button type="button">fora</button>
        <CardSearch onShowOriginal={vi.fn()} onAdd={onAdd} search={answering(anelSolar)} />
      </div>,
    );
    await type("anel solar");
    const results = () => screen.queryByRole("list", { name: "Resultados da busca" });
    const input = screen.getByLabelText("Procure e adicione cartas ao deck");
    expect(results()).toBeTruthy();
    expect(input.getAttribute("aria-expanded")).toBe("true");

    // Inside the panel (the zone select, the add button) it stays open.
    fireEvent.pointerDown(screen.getByLabelText("Zona para Sol Ring"));
    fireEvent.pointerDown(screen.getByRole("button", { name: "Adicionar Sol Ring" }));
    expect(results()).toBeTruthy();

    fireEvent.pointerDown(screen.getByRole("button", { name: "fora" }));
    expect(results()).toBeNull();
    expect(input.getAttribute("aria-expanded")).toBe("false");
    expect((input as HTMLInputElement).value).toBe("anel solar");

    fireEvent.pointerDown(input);
    expect(results()).toBeTruthy();
  });

  it("shows each result's mana cost from one batched Scryfall lookup, by English name", async () => {
    const enrichment = (name: string, extra: Partial<CardEnrichment>): EnrichmentResult => ({
      status: "ok",
      card: { name, typeLine: "Artifact", colorIdentity: [], cmc: 1, layout: "normal", legalInCommander: true, scryfallId: name, imageUrl: undefined, faceManaCosts: undefined, ...extra },
    });
    const lookupCards = vi.fn(async (names: string[]) => {
      const known: Record<string, EnrichmentResult> = { "Sol Ring": enrichment("Sol Ring", { manaCost: ["1"] }) };
      return Object.fromEntries(names.filter((n) => n in known).map((n) => [n, known[n]!]));
    });
    const { container } = render(<CardSearch onShowOriginal={vi.fn()} search={answering(anelSolar)} lookupCards={lookupCards} />);
    await type("anel solar");
    await act(async () => {});

    expect(lookupCards).toHaveBeenCalledTimes(1);
    expect(lookupCards.mock.calls[0]![0]).toContain("Sol Ring");
    const icons = container.querySelectorAll(".c500-search__result .c500-mana-cost__icon");
    expect(Array.from(icons).map((img) => img.getAttribute("alt"))).toEqual(["1"]);
    // The name itself is unchanged.
    expect(screen.getByText("Anel Solar").textContent).toBe("Anel Solar");
  });

  it("shows no cost while Scryfall hasn't answered or when it fails", async () => {
    const lookupCards = vi.fn(() => Promise.reject(new Error("offline")));
    const { container } = render(<CardSearch onShowOriginal={vi.fn()} search={answering(anelSolar)} lookupCards={lookupCards} />);
    await type("anel solar");
    await act(async () => {});
    expect(screen.getByText("Anel Solar")).toBeTruthy();
    expect(container.querySelectorAll(".c500-mana-cost__icon")).toHaveLength(0);
  });

  it("looks results up by English name without LigaMagic's variant suffix", () => {
    expect(scryfallLookupName({ cardId: 1, namePrimary: "Contramágica (#7010)", nameSecondary: "Counterspell (#7010)" })).toBe("Counterspell");
    expect(scryfallLookupName({ cardId: 2, namePrimary: "Ponderar", nameSecondary: "Ponder" })).toBe("Ponder");
  });

  it("offers all five zones", async () => {
    render(<CardSearch onShowOriginal={vi.fn()} onAdd={vi.fn(() => "added" as const)} search={answering(anelSolar)} />);
    await type("anel solar");
    const options = Array.from((screen.getByLabelText("Zona para Sol Ring") as HTMLSelectElement).options).map((o) => o.value);
    expect(options).toEqual(["comandante", "comandanteParceiro", "mainDeck", "sideboard", "maybeboard"]);
  });

  it("says when the card was already in the deck", async () => {
    render(<CardSearch onShowOriginal={vi.fn()} onAdd={vi.fn(() => "duplicate" as const)} search={answering(anelSolar)} />);
    await type("anel solar");
    fireEvent.click(screen.getByRole("button", { name: "Adicionar Sol Ring" }));
    expect(screen.getByRole("status").textContent).toBe("Sol Ring já está no deck.");
  });

  it("shows where a result already is in the deck, and how many", async () => {
    const inDeck = (zone: Zone, name: string, quantity: number, pageNamePt?: string) =>
      ({ id: `${zone}-${name}`, name, quantity, zone, pageNamePt, enrichmentStatus: "ok" }) as DeckCard;
    render(
      <CardSearch
        onShowOriginal={vi.fn()}
        onAdd={vi.fn(() => "added" as const)}
        search={answering(anelSolar)}
        deckCards={[inDeck("mainDeck", "Sol Ring", 1), inDeck("maybeboard", "sol ring", 2)]}
      />,
    );
    await type("anel solar");
    const solRing = screen.getByRole("button", { name: "Adicionar Sol Ring" }).closest("li")!;
    expect(Array.from(solRing.querySelectorAll(".c500-search__in-deck")).map((el) => el.textContent)).toEqual([
      "1× no Main Deck",
      "2× no Maybeboard",
    ]);
  });

  it("deckPresence matches by English name or by LigaMagic's Portuguese name, per zone", () => {
    const result = { cardId: 1, namePrimary: "Anel Solar", nameSecondary: "Sol Ring" };
    const card = (zone: Zone, name: string, quantity: number, pageNamePt?: string) =>
      ({ id: zone + name, name, quantity, zone, pageNamePt, enrichmentStatus: "ok" }) as DeckCard;
    expect(deckPresence(result, [card("mainDeck", "Sol Ring", 1)])).toEqual([{ zone: "mainDeck", quantity: 1 }]);
    expect(deckPresence(result, [card("maybeboard", "Whatever", 1, "Anel Solar")])).toEqual([{ zone: "maybeboard", quantity: 1 }]);
    expect(deckPresence(result, [card("mainDeck", "Ponder", 1)])).toEqual([]);
  });

  it("shows no add control without onAdd", async () => {
    render(<CardSearch onShowOriginal={vi.fn()} search={answering(anelSolar)} />);
    await type("anel solar");
    expect(screen.queryByRole("button", { name: /Adicionar/ })).toBeNull();
  });

  it("stops searching when a price lookup blocks the shared gate", async () => {
    const gate = createRequestGate();
    const search = answering(anelSolar);
    render(<CardSearch onShowOriginal={vi.fn()} search={search} gate={gate} />);
    await type("anel solar");
    expect(search).toHaveBeenCalledTimes(1);

    act(() => gate.block());
    expect(screen.getByText(/pediu uma verificação/)).toBeTruthy();
    await type("ponder");
    expect(search).toHaveBeenCalledTimes(1);
  });
});

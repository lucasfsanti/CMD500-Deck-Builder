import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { buildCardPageUrl, createCardPriceLookup, parseCardPage } from "./card-price";
import { createRequestGate } from "./request-gate";
import type { FetchLike } from "./card-search";

const page = (name: string) => readFileSync(path.join(process.cwd(), "test/fixtures/ligamagic-card", name), "utf8");
const brainstorm = page("brainstorm.html");
const winota = page("winota.html");
const solRing = page("sol-ring.html");
const lightningBolt = page("lightning-bolt.html");
const forceOfWill = page("force-of-will.html");

/** Replaces one `var <name> = …;` literal with `replacement`. */
function withLiteral(html: string, name: string, replacement: string): string {
  const re = new RegExp(`var ${name} = [\\s\\S]*?\\];`);
  expect(re.test(html)).toBe(true);
  return html.replace(re, `var ${name} = ${replacement};`);
}

function editionsOf(html: string): Array<Record<string, unknown>> {
  return JSON.parse(/var cards_editions = (\[[\s\S]*?\]);\s*(?:var|<\/script>|\n)/.exec(html)?.[1] ?? "[]");
}

describe("parseCardPage: the lowest valid printing with a listing", () => {
  it("Brainstorm: 7,54 (trc #434), skipping me2 and plist without listings and both WCD printings", () => {
    expect(parseCardPage(brainstorm, "Brainstorm")).toEqual({ kind: "ok", price: 7.54 });
  });

  it("Brainstorm: the renamed Endwalker reprint (FCA #28, id 77966) counts", () => {
    // Make Endwalker the cheapest printing.
    const cheaper = brainstorm.replace(/("idcard":77966[^}]*?"price":(?:\[|\{"0":)\{"p":")[\d.]+/, "$10.50");
    expect(cheaper).not.toBe(brainstorm);
    expect(parseCardPage(cheaper, "Brainstorm")).toEqual({ kind: "ok", price: 0.5 });
  });

  it("Brainstorm: printings sharing an edition id are told apart by num", () => {
    const html = withLiteral(
      withLiteral(
        brainstorm,
        "cards_editions",
        JSON.stringify([
          { id: 480848, idcard: 4214, code: "sldex16", num: "7013", price: [{ p: "1.00" }] },
          { id: 480848, idcard: 4214, code: "sldex16", num: "7016", price: [{ p: "5.00" }] },
        ]),
      ),
      "cards_stock",
      JSON.stringify([{ id: 1, idEdicao: "480848", num: "7016", extras: 0 }]),
    );
    expect(parseCardPage(html, "Brainstorm")).toEqual({ kind: "ok", price: 5 });
  });

  it("Brainstorm: me2 (2,90) stays excluded by its code even when given a listing", () => {
    const me2 = editionsOf(brainstorm).find((e) => e.code === "me2");
    expect(me2).toBeDefined();
    const html = brainstorm.replace("var cards_stock = [", `var cards_stock = [{"id":1,"idEdicao":"${String(me2?.id)}","num":"${String(me2?.num)}","extras":0},`);
    expect(parseCardPage(html, "Brainstorm")).toEqual({ kind: "ok", price: 7.54 });
  });

  it("Winota: 29,78 from Bartz Klauser (FCA #19, id 78017), reading object and array price formats", () => {
    expect(parseCardPage(winota, "Winota, Joiner of Forces")).toEqual({ kind: "ok", price: 29.78 });
    const formats = new Set(editionsOf(winota).map((e) => (Array.isArray(e.price) ? "array" : "object")));
    expect(formats).toEqual(new Set(["array", "object"]));
  });

  it("Sol Ring: 6,84 (c15)", () => {
    expect(parseCardPage(solRing, "Sol Ring")).toEqual({ kind: "ok", price: 6.84 });
  });

  it("a listing with an empty num counts for its edition", () => {
    const html = withLiteral(
      withLiteral(solRing, "cards_editions", JSON.stringify([{ id: 9, idcard: 16117, code: "c21", num: "263", price: [{ p: "3.10" }] }])),
      "cards_stock",
      JSON.stringify([{ id: 1, idEdicao: "9", num: "", extras: 0 }]),
    );
    expect(parseCardPage(html, "Sol Ring")).toEqual({ kind: "ok", price: 3.1 });
  });

  it("Lightning Bolt: 8,00, ignoring ced, cedi, ptd, 30a and rf30a by code and Alpha and Summer Magic without listings", () => {
    expect(parseCardPage(lightningBolt, "Lightning Bolt")).toEqual({ kind: "ok", price: 8 });
  });

  it("Force of Will: 326,60 (ai #42), ignoring the three WCD printings and empty med/vma", () => {
    expect(parseCardPage(forceOfWill, "Force of Will")).toEqual({ kind: "ok", price: 326.6 });
  });

  it("ignores a cheaper printing with an invalid code even when it has a listing", () => {
    const html = withLiteral(
      withLiteral(
        solRing,
        "cards_editions",
        JSON.stringify([
          { id: 1, idcard: 16117, code: "wcd", num: "1", price: [{ p: "0.10" }] },
          { id: 2, idcard: 16117, code: "c15", num: "268", price: [{ p: "6.84" }] },
        ]),
      ),
      "cards_stock",
      JSON.stringify([
        { id: 1, idEdicao: "1", num: "1" },
        { id: 2, idEdicao: "2", num: "268" },
      ]),
    );
    expect(parseCardPage(html, "Sol Ring")).toEqual({ kind: "ok", price: 6.84 });
  });

  it("ignores a p of 0 and [] extras", () => {
    const html = withLiteral(
      withLiteral(
        solRing,
        "cards_editions",
        JSON.stringify([{ id: 2, idcard: 16117, code: "c15", num: "268", price: { "0": { p: "0.00" }, "2": [], "31": { p: "12.00" } } }]),
      ),
      "cards_stock",
      JSON.stringify([{ id: 2, idEdicao: "2", num: "268" }]),
    );
    expect(parseCardPage(html, "Sol Ring")).toEqual({ kind: "ok", price: 12 });
  });

  it("gives an unknown price when every printing is excluded", () => {
    const html = withLiteral(solRing, "cards_stock", "[]");
    expect(parseCardPage(html, "Sol Ring")).toEqual({ kind: "ok", price: undefined });
  });

  it.each([
    ["a title for a different card", (html: string) => html, "Mana Crypt"],
    ["a missing cards_editions", (html: string) => html.replace("var cards_editions", "var other_editions"), "Sol Ring"],
    ["a missing cards_stock", (html: string) => html.replace("var cards_stock", "var other_stock"), "Sol Ring"],
    ["an unparsable cards_editions", (html: string) => withLiteral(html, "cards_editions", "[{broken]"), "Sol Ring"],
    ["a title without an English name", (html: string) => html.replace(/<title>[^<]*<\/title>/, "<title>LigaMagic</title>"), "Sol Ring"],
  ])("is unrecognized for %s", (_label, transform, name) => {
    expect(parseCardPage(transform(solRing), name)).toEqual({ kind: "unrecognized" });
  });

  it("decodes the title's entities and matches names case- and accent-insensitively", () => {
    expect(parseCardPage(forceOfWill, "force of will")).toEqual({ kind: "ok", price: 326.6 });
  });

  it("reads a split card's English name, whose faces are joined by //", () => {
    const html = solRing.replace(/<title>[^<]*<\/title>/, "<title>Fogo // Gelo / Fire // Ice | Busca de Cartas | LigaMagic</title>");
    expect(parseCardPage(html, "Fire // Ice")).toEqual({ kind: "ok", price: 6.84 });
  });
});

describe("createCardPriceLookup", () => {
  function fetchReturning(html: string, init: ResponseInit = {}) {
    return vi.fn<FetchLike>(async () => new Response(html, init));
  }

  it("requests the card page same-origin by English name", async () => {
    const fetchImpl = fetchReturning(solRing);
    const lookup = createCardPriceLookup({ gate: createRequestGate(), origin: "https://www.ligamagic.com.br", fetchImpl });
    expect(await lookup.lookup("Sol Ring")).toEqual({ kind: "ok", price: 6.84 });
    expect(fetchImpl).toHaveBeenCalledWith("https://www.ligamagic.com.br/?view=cards%2Fcard&card=Sol+Ring&tipo=1", {
      method: "GET",
      credentials: "same-origin",
    });
    expect(buildCardPageUrl("Sol Ring", "https://www.ligamagic.com.br")).toBe(
      "https://www.ligamagic.com.br/?view=cards%2Fcard&card=Sol+Ring&tipo=1",
    );
  });

  it("sends no request for basic lands", async () => {
    const fetchImpl = fetchReturning(solRing);
    const lookup = createCardPriceLookup({ gate: createRequestGate(), fetchImpl });
    expect(await lookup.lookup("Island")).toEqual({ kind: "basic-land" });
    expect(await lookup.lookup("Wastes")).toEqual({ kind: "basic-land" });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("reuses a looked-up price without a new request", async () => {
    const fetchImpl = fetchReturning(solRing);
    const lookup = createCardPriceLookup({ gate: createRequestGate(), fetchImpl });
    await lookup.lookup("Sol Ring");
    expect(await lookup.lookup("sol ring ")).toEqual({ kind: "ok", price: 6.84 });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  const SOL_RING_URL = buildCardPageUrl("Sol Ring", "https://www.ligamagic.com.br");

  it.each([
    ["HTTP 403", () => fetchReturning("", { status: 403 }), { kind: "challenge", url: SOL_RING_URL }],
    ["Cloudflare's cf-mitigated header", () => fetchReturning("<html></html>", { headers: { "cf-mitigated": "challenge" } }), { kind: "challenge", url: SOL_RING_URL }],
    ["a captcha page", () => fetchReturning("<html><title>Verificação</title><div class=\"g-recaptcha\"></div></html>"), { kind: "challenge", url: SOL_RING_URL }],
    ["HTTP 429", () => fetchReturning("", { status: 429 }), { kind: "rate-limited" }],
    ["HTTP 500", () => fetchReturning("", { status: 500 }), { kind: "error" }],
  ] as const)("blocks the shared gate after %s, with its reason, so nothing more is sent", async (_label, makeFetch, reason) => {
    const gate = createRequestGate();
    const fetchImpl = makeFetch();
    const lookup = createCardPriceLookup({ gate, origin: "https://www.ligamagic.com.br", fetchImpl });
    expect(await lookup.lookup("Sol Ring")).toEqual({ kind: "stopped", reason });
    expect(gate.isBlocked()).toBe(true);
    expect(gate.reason()).toEqual(reason);
    expect(await lookup.lookup("Ponder")).toEqual({ kind: "blocked" });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it("is blocked by a verification the search hit, and sends again once the user retries", async () => {
    const gate = createRequestGate();
    const fetchImpl = fetchReturning(solRing);
    const lookup = createCardPriceLookup({ gate, fetchImpl });
    const retried = vi.fn();
    lookup.onRetry(retried);
    gate.block({ kind: "challenge", url: "https://www.clubedaliga.com.br/api/cardsearch" });
    expect(await lookup.lookup("Sol Ring")).toEqual({ kind: "blocked" });
    expect(fetchImpl).not.toHaveBeenCalled();
    gate.retry();
    expect(retried).toHaveBeenCalledTimes(1);
    expect(await lookup.lookup("Sol Ring")).toEqual({ kind: "ok", price: 6.84 });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it("looks a stopped card up again after the retry, now that the verification is resolved", async () => {
    const gate = createRequestGate();
    const fetchImpl = vi
      .fn<FetchLike>()
      .mockResolvedValueOnce(new Response("", { status: 403 }))
      .mockResolvedValueOnce(new Response(solRing));
    const lookup = createCardPriceLookup({ gate, fetchImpl });
    expect((await lookup.lookup("Sol Ring")).kind).toBe("stopped");
    gate.retry();
    expect(await lookup.lookup("Sol Ring")).toEqual({ kind: "ok", price: 6.84 });
    expect(gate.isBlocked()).toBe(false);
  });

  it("does not block on an unrecognized page", async () => {
    const gate = createRequestGate();
    const lookup = createCardPriceLookup({ gate, fetchImpl: fetchReturning("<html><title>LigaMagic</title></html>") });
    expect(await lookup.lookup("Sol Ring")).toEqual({ kind: "unrecognized" });
    expect(gate.isBlocked()).toBe(false);
  });
});

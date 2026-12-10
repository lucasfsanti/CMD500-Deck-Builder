import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { buildCardSearchUrl, decodeHtmlEntities, parseCardSearchBody, searchCards, type FetchLike } from "./card-search";

const anelSolar = readFileSync(path.join(process.cwd(), "test/fixtures/ligamagic-search/cardsearch-anel-solar.json"), "utf8");

function respond(body: string, init: ResponseInit & { url?: string; redirected?: boolean } = {}): FetchLike {
  return vi.fn(async () => {
    const response = new Response(body, init);
    if (init.url) Object.defineProperty(response, "url", { value: init.url });
    if (init.redirected) Object.defineProperty(response, "redirected", { value: true });
    return response;
  });
}

describe("buildCardSearchUrl", () => {
  it("sends LigaMagic's Marketplace parameters with a trimmed, lowercased query", () => {
    const url = new URL(buildCardSearchUrl("  Anel Sol "));
    expect(url.origin + url.pathname).toBe("https://www.clubedaliga.com.br/api/cardsearch");
    expect(Object.fromEntries(url.searchParams)).toEqual({ tcg: "1", maxQuantity: "8", maintype: "1", query: "anel sol" });
  });
});

describe("searchCards", () => {
  it("keeps only playable cards from the recorded Anel Solar response", async () => {
    const result = await searchCards("Anel Solar", { fetchImpl: respond(anelSolar) });
    // Two products and two Art Cards are dropped; Sol Ring's id comes from __key.
    expect(result).toEqual({ kind: "ok", results: [{ cardId: 16117, namePrimary: "Anel Solar", nameSecondary: "Sol Ring" }] });
  });

  it("omits credentials and adds no headers", async () => {
    const fetchImpl = respond(anelSolar);
    const controller = new AbortController();
    await searchCards("anel solar", { fetchImpl, signal: controller.signal });
    expect(fetchImpl).toHaveBeenCalledWith(buildCardSearchUrl("anel solar"), {
      method: "GET",
      credentials: "omit",
      signal: controller.signal,
    });
  });

  it("returns ok with no results when the search finds no cards", async () => {
    const body = JSON.stringify({ query: "zzz", suggestions: [], data: [], showAll: false });
    expect(await searchCards("zzz", { fetchImpl: respond(body) })).toEqual({ kind: "ok", results: [] });
  });

  it("keeps numbered variants, which are separate LigaMagic cards", async () => {
    const body = JSON.stringify({
      data: [{ __key: "marketplace:cards:tcg1:70001_1", optionFormat: 1, sNomeIdiomaPrincipal: "Sol Ring (#249)", sNomeIdiomaSecundario: "Sol Ring (#249)" }],
    });
    expect(await searchCards("sol ring", { fetchImpl: respond(body) })).toEqual({
      kind: "ok",
      results: [{ cardId: 70001, namePrimary: "Sol Ring (#249)" }],
    });
  });

  const SOL_RING_URL = buildCardSearchUrl("sol ring");
  const challenge = { kind: "stopped", reason: { kind: "challenge", url: SOL_RING_URL } };

  it.each([403, 503])("treats HTTP %i as a verification to open at the request's URL", async (status) => {
    expect(await searchCards("sol ring", { fetchImpl: respond("blocked", { status }) })).toEqual(challenge);
  });

  it("treats Cloudflare's cf-mitigated header as a verification, whatever the status", async () => {
    const fetchImpl = respond("<html></html>", { status: 200, headers: { "cf-mitigated": "challenge" } });
    expect(await searchCards("sol ring", { fetchImpl })).toEqual(challenge);
  });

  it("treats HTTP 429 as a rate limit, not a verification", async () => {
    expect(await searchCards("sol ring", { fetchImpl: respond("slow down", { status: 429 }) })).toEqual({
      kind: "stopped",
      reason: { kind: "rate-limited" },
    });
  });

  it("treats a captcha page answered with 200 as a verification", async () => {
    const body = "<html><body><div class=\"g-recaptcha\">Please complete the captcha</div></body></html>";
    expect(await searchCards("sol ring", { fetchImpl: respond(body) })).toEqual(challenge);
  });

  it("treats a redirect away from the search service as a verification", async () => {
    const fetchImpl = respond("<html></html>", { redirected: true, url: "https://www.clubedaliga.com.br/verify" });
    expect(await searchCards("sol ring", { fetchImpl })).toEqual(challenge);
  });

  it("treats other failed statuses and network failures as errors", async () => {
    const error = { kind: "stopped", reason: { kind: "error" } };
    expect(await searchCards("sol ring", { fetchImpl: respond("oops", { status: 500 }) })).toEqual(error);
    const offline: FetchLike = vi.fn(async () => {
      throw new TypeError("Failed to fetch");
    });
    expect(await searchCards("sol ring", { fetchImpl: offline })).toEqual(error);
  });

  it("rethrows an abort so a superseded search isn't reported as a failure", async () => {
    const aborted: FetchLike = vi.fn(async () => {
      throw new DOMException("The operation was aborted.", "AbortError");
    });
    await expect(searchCards("sol ring", { fetchImpl: aborted })).rejects.toMatchObject({ name: "AbortError" });
  });
});

describe("parseCardSearchBody", () => {
  it.each([
    ["a body that isn't JSON", "<html><body>Nova busca</body></html>"],
    ["JSON without a data array", JSON.stringify({ query: "sol", results: [] })],
    ["a JSON array", "[]"],
  ])("treats %s as unrecognized", (_label, body) => {
    expect(parseCardSearchBody(body)).toEqual({ kind: "unrecognized" });
  });

  it("skips entries whose key isn't a card key", () => {
    const body = JSON.stringify({
      data: [
        { __key: "marketplace:cards:tcg1:abc_1", optionFormat: 1, sNomeIdiomaPrincipal: "Broken" },
        { __key: "marketplace:cards:tcg1:16117_1", optionFormat: 1, sNomeIdiomaPrincipal: "Anel Solar", sNomeIdiomaSecundario: "Sol Ring" },
      ],
    });
    expect(parseCardSearchBody(body)).toEqual({ kind: "ok", results: [{ cardId: 16117, namePrimary: "Anel Solar", nameSecondary: "Sol Ring" }] });
  });
});

describe("HTML entities in LigaMagic's names", () => {
  it("decodes accented names, as LigaMagic's search sends them", () => {
    // Recorded from the live service (2026-12-06): query "contramágica".
    const body = JSON.stringify({
      data: [
        { __key: "marketplace:cards:tcg1:1234_1", optionFormat: 1, sNomeIdiomaPrincipal: "Contram&aacute;gica", sNomeIdiomaSecundario: "Counterspell" },
        { __key: "marketplace:cards:tcg1:5678_1", optionFormat: 1, sNomeIdiomaPrincipal: "Ca&ccedil;ador &amp; Presa", sNomeIdiomaSecundario: "Hunter &#38; Prey" },
      ],
    });
    const response = parseCardSearchBody(body);
    expect(response).toEqual({
      kind: "ok",
      results: [
        { cardId: 1234, namePrimary: "Contramágica", nameSecondary: "Counterspell" },
        { cardId: 5678, namePrimary: "Caçador & Presa", nameSecondary: "Hunter & Prey" },
      ],
    });
  });

  it("keeps markup-looking text as text", () => {
    expect(decodeHtmlEntities("&lt;b&gt;x &aacute;")).toBe("<b>x á");
    expect(decodeHtmlEntities("<img src=x onerror=alert(1)>&eacute;")).toBe("<img src=x onerror=alert(1)>é");
  });
});

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { chrome, fetch, resetNativeBridgeForTests, setMessageHandler } from "./chrome-shim";
import { NATIVE_BRIDGE_NAME, type NativeBridgeObject } from "./native-bridge";

type Request = { id: number; op: string; [key: string]: unknown };

/** A stand-in for the app's injected object: answers with `answer`, asynchronously like WebView. */
function installFakeBridge(answer: (request: Request) => { ok: boolean; result?: unknown; error?: string }) {
  const sent: Request[] = [];
  const object: NativeBridgeObject = {
    onmessage: null,
    postMessage(message: string) {
      const request = JSON.parse(message) as Request;
      sent.push(request);
      const reply = { id: request.id, ...answer(request) };
      setTimeout(() => object.onmessage?.({ data: JSON.stringify(reply) }), 0);
    },
  };
  (globalThis as Record<string, unknown>)[NATIVE_BRIDGE_NAME] = object;
  resetNativeBridgeForTests();
  return sent;
}

afterEach(() => {
  delete (globalThis as Record<string, unknown>)[NATIVE_BRIDGE_NAME];
  resetNativeBridgeForTests();
  localStorage.clear();
  sessionStorage.clear();
  setMessageHandler(undefined);
  vi.restoreAllMocks();
});

describe("chrome.storage through the app", () => {
  it("serializes values to the app and parses them back", async () => {
    const stored = new Map<string, string>();
    const sent = installFakeBridge((request) => {
      if (request.op === "storage.set") {
        for (const [key, value] of Object.entries(request.items as Record<string, string>)) stored.set(key, value);
        return { ok: true };
      }
      if (request.op === "storage.get") {
        const keys = request.keys as string[];
        return { ok: true, result: Object.fromEntries(keys.map((key) => [key, stored.get(key) ?? null])) };
      }
      if (request.op === "storage.remove") {
        for (const key of request.keys as string[]) stored.delete(key);
        return { ok: true };
      }
      return { ok: false, error: "unexpected" };
    });

    await chrome.storage.local.set({ deckbuilderView: "original", cache: { a: [1, 2] } });
    expect(await chrome.storage.local.get("deckbuilderView")).toEqual({ deckbuilderView: "original" });
    expect(await chrome.storage.local.get(["cache", "missing"])).toEqual({ cache: { a: [1, 2] } });
    await chrome.storage.local.remove("cache");
    expect(await chrome.storage.local.get("cache")).toEqual({});

    expect(sent.map((request) => [request.op, request.area])).toEqual([
      ["storage.set", "local"],
      ["storage.get", "local"],
      ["storage.get", "local"],
      ["storage.remove", "local"],
      ["storage.get", "local"],
    ]);
    // Nothing lands in LigaMagic's own storage.
    expect(localStorage.length).toBe(0);
  });

  it("names the session area for chrome.storage.session", async () => {
    const sent = installFakeBridge(() => ({ ok: true, result: { k: "1" } }));
    expect(await chrome.storage.session.get("k")).toEqual({ k: 1 });
    expect(sent[0]).toMatchObject({ op: "storage.get", area: "session", keys: ["k"] });
  });

  it("rejects when the app reports an error", async () => {
    installFakeBridge(() => ({ ok: false, error: "disk full" }));
    await expect(chrome.storage.local.set({ k: 1 })).rejects.toThrow("disk full");
  });
});

describe("chrome.storage without the app", () => {
  it("falls back to the page's storage under a prefix", async () => {
    await chrome.storage.local.set({ view: "deckbuilder" });
    await chrome.storage.session.set({ relay: { id: 3 } });
    expect(localStorage.getItem("lmde:view")).toBe('"deckbuilder"');
    expect(sessionStorage.getItem("lmde:relay")).toBe('{"id":3}');
    expect(await chrome.storage.local.get("view")).toEqual({ view: "deckbuilder" });
    await chrome.storage.local.remove("view");
    expect(await chrome.storage.local.get("view")).toEqual({});
  });
});

describe("chrome.runtime.sendMessage", () => {
  it("is answered by the registered handler", async () => {
    setMessageHandler(async (message: { type: string }) => ({ echoed: message.type }));
    expect(await chrome.runtime.sendMessage({ type: "lookupCard" })).toEqual({ echoed: "lookupCard" });
  });

  it("has no getURL or onMessage, so the extension's self-start guards stay off", () => {
    expect("getURL" in chrome.runtime).toBe(false);
    expect("onMessage" in chrome.runtime).toBe(false);
  });
});

describe("fetch", () => {
  it("sends Scryfall's API through the app", async () => {
    const sent = installFakeBridge(() => ({
      ok: true,
      result: { status: 200, statusText: "OK", contentType: "application/json", body: '{"object":"list"}' },
    }));
    const pageFetch = vi.spyOn(globalThis, "fetch");

    const response = await fetch("https://api.scryfall.com/cards/collection", {
      method: "post",
      headers: { "Content-Type": "application/json" },
      body: '{"identifiers":[]}',
    });

    expect(pageFetch).not.toHaveBeenCalled();
    expect(sent[0]).toMatchObject({
      op: "fetch",
      url: "https://api.scryfall.com/cards/collection",
      method: "POST",
      headers: { "content-type": "application/json" },
      body: '{"identifiers":[]}',
    });
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("application/json");
    expect(await response.json()).toEqual({ object: "list" });
  });

  it("passes the app's error statuses on as responses", async () => {
    installFakeBridge(() => ({
      ok: true,
      result: { status: 404, statusText: "Not Found", contentType: "application/json", body: "{}" },
    }));
    const response = await fetch(new URL("https://api.scryfall.com/cards/named?fuzzy=x"));
    expect(response.ok).toBe(false);
    expect(response.status).toBe(404);
  });

  it("rejects like a network failure when the app can't reach Scryfall", async () => {
    installFakeBridge(() => ({ ok: false, error: "timeout" }));
    await expect(fetch("https://api.scryfall.com/cards/named?fuzzy=x")).rejects.toBeInstanceOf(TypeError);
  });

  it("honours an abort signal", async () => {
    installFakeBridge(() => ({ ok: true, result: { status: 200, statusText: "OK", contentType: "", body: "" } }));
    const controller = new AbortController();
    controller.abort();
    await expect(
      fetch("https://api.scryfall.com/cards/named?fuzzy=x", { signal: controller.signal }),
    ).rejects.toMatchObject({ name: "AbortError" });
  });

  it("leaves every other URL to the page's fetch", async () => {
    const sent = installFakeBridge(() => ({ ok: true }));
    const pageFetch = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("ok"));
    const init = { credentials: "omit" as const };
    await fetch("https://www.ligamagic.com.br/?view=cards/search&card=x", init);
    expect(pageFetch).toHaveBeenCalledWith("https://www.ligamagic.com.br/?view=cards/search&card=x", init);
    expect(sent).toEqual([]);
  });

  it("uses the page's fetch for Scryfall too when the app's bridge is missing", async () => {
    const pageFetch = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("{}"));
    await fetch("https://api.scryfall.com/cards/named?fuzzy=x");
    expect(pageFetch).toHaveBeenCalledOnce();
  });
});

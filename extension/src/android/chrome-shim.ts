// The Android build's stand-in for the browser-extension APIs. In the app,
// the bundle runs inside LigaMagic's page (a WebView has no extension
// runtime), so the build injects this module's `chrome` and `fetch` in place
// of the globals of the same names, through esbuild's `inject` option (see
// scripts/build.mjs): the extension's own code runs unchanged, and the page's
// own `window.chrome` and `window.fetch` are left as they are.
//
// - chrome.storage.local / .session: kept by the app (a database on the
//   phone, and memory for the app's lifetime), out of LigaMagic's own
//   storage; without the app's bridge, the page's localStorage and
//   sessionStorage, under an "lmde:" prefix.
// - chrome.runtime.sendMessage: answered in the page by the background
//   script's own handler, which the Android entry registers.
// - fetch: Scryfall's API goes through the app, so LigaMagic's
//   Content-Security-Policy doesn't decide whether card data loads; any other
//   URL goes to the page's fetch, as in the extension.

import {
  createNativeBridge,
  findNativeBridgeObject,
  type NativeBridge,
  type NativeFetchResult,
  type StorageAreaName,
} from "./native-bridge";

/** Hosts whose requests go through the app rather than the page. */
export const NATIVE_FETCH_HOSTS = new Set(["api.scryfall.com"]);

const FALLBACK_PREFIX = "lmde:";

let bridge: NativeBridge | null | undefined;

function nativeBridge(): NativeBridge | undefined {
  if (bridge === undefined) {
    const object = findNativeBridgeObject();
    bridge = object ? createNativeBridge(object) : null;
  }
  return bridge ?? undefined;
}

/** For tests: forget the bridge found so far, so the next call looks again. */
export function resetNativeBridgeForTests(): void {
  bridge = undefined;
}

function toKeys(keys: string | string[] | null | undefined): string[] {
  if (keys == null) return [];
  return Array.isArray(keys) ? keys : [keys];
}

function webStorage(area: StorageAreaName): Storage {
  return area === "local" ? globalThis.localStorage : globalThis.sessionStorage;
}

function parseStored(raw: string | null | undefined): unknown {
  if (raw == null) return undefined;
  try {
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

/** The slice of chrome.storage.StorageArea the extension uses. */
export interface ShimStorageArea {
  get(keys: string | string[]): Promise<Record<string, unknown>>;
  set(items: Record<string, unknown>): Promise<void>;
  remove(keys: string | string[]): Promise<void>;
}

function storageArea(area: StorageAreaName): ShimStorageArea {
  return {
    async get(keys) {
      const wanted = toKeys(keys);
      const found: Record<string, unknown> = {};
      const native = nativeBridge();
      if (native) {
        const raw = await native.request<Record<string, string | null>>({ op: "storage.get", area, keys: wanted });
        for (const key of wanted) {
          const value = parseStored(raw?.[key]);
          if (value !== undefined) found[key] = value;
        }
        return found;
      }
      const storage = webStorage(area);
      for (const key of wanted) {
        const value = parseStored(storage.getItem(FALLBACK_PREFIX + key));
        if (value !== undefined) found[key] = value;
      }
      return found;
    },

    async set(items) {
      const serialized: Record<string, string> = {};
      for (const [key, value] of Object.entries(items)) {
        // chrome.storage keeps JSON-serializable values; undefined is dropped.
        if (value !== undefined) serialized[key] = JSON.stringify(value);
      }
      const native = nativeBridge();
      if (native) {
        await native.request({ op: "storage.set", area, items: serialized });
        return;
      }
      const storage = webStorage(area);
      for (const [key, value] of Object.entries(serialized)) storage.setItem(FALLBACK_PREFIX + key, value);
    },

    async remove(keys) {
      const wanted = toKeys(keys);
      const native = nativeBridge();
      if (native) {
        await native.request({ op: "storage.remove", area, keys: wanted });
        return;
      }
      const storage = webStorage(area);
      for (const key of wanted) storage.removeItem(FALLBACK_PREFIX + key);
    },
  };
}

type MessageHandler = (message: never) => Promise<unknown>;
let messageHandler: MessageHandler | undefined;

/** Registers what answers chrome.runtime.sendMessage: the background script's handler. */
export function setMessageHandler(handler: MessageHandler | undefined): void {
  messageHandler = handler;
}

export const chrome = {
  storage: {
    local: storageArea("local"),
    session: storageArea("session"),
  },
  // No getURL and no onMessage: the content script's and the background
  // script's self-start guards look for those, and in the app the Android
  // entry starts both itself.
  runtime: {
    async sendMessage(message: unknown): Promise<unknown> {
      if (!messageHandler) throw new Error("LigaMagic Deckbuilder Enhancer: no message handler registered");
      return messageHandler(message as never);
    },
  },
};

function requestUrl(input: RequestInfo | URL): string {
  if (typeof input === "string") return input;
  if (input instanceof URL) return input.href;
  return input.url;
}

function headersRecord(headers: HeadersInit | undefined): Record<string, string> {
  const record: Record<string, string> = {};
  if (!headers) return record;
  new Headers(headers).forEach((value, key) => {
    record[key] = value;
  });
  return record;
}

function abortError(): Error {
  return new DOMException("The operation was aborted.", "AbortError");
}

async function nativeFetch(native: NativeBridge, url: string, init: RequestInit = {}): Promise<Response> {
  const signal = init.signal ?? undefined;
  if (signal?.aborted) throw abortError();
  if (init.body != null && typeof init.body !== "string") {
    throw new TypeError("LigaMagic Deckbuilder Enhancer: only string bodies go through the app");
  }
  const request = native.request<NativeFetchResult>({
    op: "fetch",
    url,
    method: (init.method ?? "GET").toUpperCase(),
    headers: headersRecord(init.headers),
    ...(typeof init.body === "string" ? { body: init.body } : {}),
  });
  const result = await (signal
    ? Promise.race([
        request,
        new Promise<never>((_, reject) => signal.addEventListener("abort", () => reject(abortError()), { once: true })),
      ])
    : request
  ).catch((error: unknown) => {
    if (error instanceof DOMException && error.name === "AbortError") throw error;
    // The same rejection a failed network request gives in a browser.
    throw new TypeError(`Failed to fetch: ${error instanceof Error ? error.message : String(error)}`);
  });
  const nullBody = result.status === 204 || result.status === 205 || result.status === 304;
  return new Response(nullBody ? null : result.body, {
    status: result.status,
    statusText: result.statusText,
    headers: result.contentType ? { "content-type": result.contentType } : {},
  });
}

export function fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const native = nativeBridge();
  if (native) {
    let url: URL | undefined;
    try {
      url = new URL(requestUrl(input), globalThis.location?.href);
    } catch {
      url = undefined;
    }
    if (url && url.protocol === "https:" && NATIVE_FETCH_HOSTS.has(url.hostname)) {
      return nativeFetch(native, url.href, init);
    }
  }
  return globalThis.fetch(input, init);
}

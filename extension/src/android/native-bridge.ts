// The page side of the Android app's native bridge. The app registers a
// web message listener named `lmdeNative` (WebViewCompat.addWebMessageListener)
// for LigaMagic's origins only; the object it injects into those pages
// carries requests to the app and the app's replies back. Every request
// carries an id; the reply with the same id settles it.

/** The object the app injects into LigaMagic's pages; see MainActivity.kt. */
export interface NativeBridgeObject {
  postMessage(message: string): void;
  onmessage: ((event: { data: unknown }) => void) | null;
}

/** What the page asks the app for. */
export type NativeRequest =
  | { op: "storage.get"; area: StorageAreaName; keys: string[] }
  | { op: "storage.set"; area: StorageAreaName; items: Record<string, string> }
  | { op: "storage.remove"; area: StorageAreaName; keys: string[] }
  | {
      op: "fetch";
      url: string;
      method: string;
      headers: Record<string, string>;
      body?: string;
    };

export type StorageAreaName = "local" | "session";

/** The app's answer to a `fetch` request. */
export interface NativeFetchResult {
  status: number;
  statusText: string;
  contentType: string;
  body: string;
}

interface NativeReply {
  id: number;
  ok: boolean;
  result?: unknown;
  error?: string;
}

export interface NativeBridge {
  request<T>(request: NativeRequest): Promise<T>;
}

export const NATIVE_BRIDGE_NAME = "lmdeNative";

/** The bridge the app injected into this page, if any. */
export function findNativeBridgeObject(scope: object = globalThis): NativeBridgeObject | undefined {
  const candidate = (scope as Record<string, unknown>)[NATIVE_BRIDGE_NAME];
  if (candidate && typeof (candidate as NativeBridgeObject).postMessage === "function") {
    return candidate as NativeBridgeObject;
  }
  return undefined;
}

export function createNativeBridge(object: NativeBridgeObject): NativeBridge {
  let nextId = 1;
  const pending = new Map<number, { resolve(value: unknown): void; reject(error: Error): void }>();

  object.onmessage = (event) => {
    let reply: NativeReply;
    try {
      reply = JSON.parse(String(event.data)) as NativeReply;
    } catch {
      return;
    }
    const entry = pending.get(reply.id);
    if (!entry) return;
    pending.delete(reply.id);
    if (reply.ok) entry.resolve(reply.result);
    else entry.reject(new Error(reply.error ?? "LigaMagic Deckbuilder Enhancer: native request failed"));
  };

  return {
    request<T>(request: NativeRequest): Promise<T> {
      const id = nextId++;
      return new Promise<T>((resolve, reject) => {
        pending.set(id, { resolve: resolve as (value: unknown) => void, reject });
        try {
          object.postMessage(JSON.stringify({ id, ...request }));
        } catch (error) {
          pending.delete(id);
          reject(error instanceof Error ? error : new Error(String(error)));
        }
      });
    },
  };
}

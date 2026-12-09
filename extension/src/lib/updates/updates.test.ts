import { describe, expect, it, vi } from "vitest";
import { MemoryStore } from "../scryfall/cache";
import {
  CHECK_INTERVAL_MS,
  DISMISSED_KEY,
  LAST_CHECK_KEY,
  LATEST_RELEASE_API,
  checkForUpdate,
  dismissUpdate,
  isNewer,
  parseLatestRelease,
  parseVersion,
} from "./updates";

const RELEASE_URL = "https://github.com/lucasfsanti/LigaMagic-Deckbuilder-Enhancer/releases/tag/v0.2.0";

function release(overrides: Record<string, unknown> = {}) {
  return { tag_name: "v0.2.0", html_url: RELEASE_URL, draft: false, prerelease: false, ...overrides };
}

function jsonResponse(body: unknown, status = 200): Response {
  return { ok: status >= 200 && status < 300, status, json: async () => body } as Response;
}

describe("versions", () => {
  it("reads major.minor.patch, with or without the tag's v", () => {
    expect(parseVersion("0.1.0")).toEqual([0, 1, 0]);
    expect(parseVersion("v1.12.3")).toEqual([1, 12, 3]);
    expect(parseVersion("2.0.0-beta.1")).toEqual([2, 0, 0]);
    for (const version of ["", "1.2", "1.2.3.4", "v", "nightly", "1.x.0"]) {
      expect(parseVersion(version)).toBeUndefined();
    }
  });

  it("compares part by part, as numbers", () => {
    expect(isNewer("0.2.0", "0.1.0")).toBe(true);
    expect(isNewer("0.10.0", "0.9.9")).toBe(true);
    expect(isNewer("1.0.0", "0.99.99")).toBe(true);
    expect(isNewer("0.1.1", "0.1.0")).toBe(true);
    expect(isNewer("0.1.0", "0.1.0")).toBe(false);
    expect(isNewer("0.1.0", "0.2.0")).toBe(false);
    expect(isNewer("nightly", "0.1.0")).toBe(false);
  });
});

describe("parseLatestRelease", () => {
  it("reads the version and the release page", () => {
    expect(parseLatestRelease(release())).toEqual({ version: "0.2.0", url: RELEASE_URL });
  });

  it("never links outside the repository's releases", () => {
    expect(parseLatestRelease(release({ html_url: "https://example.com/" }))).toEqual({
      version: "0.2.0",
      url: RELEASE_URL,
    });
  });

  it("skips drafts, pre-releases and unreadable answers", () => {
    expect(parseLatestRelease(release({ draft: true }))).toBeUndefined();
    expect(parseLatestRelease(release({ prerelease: true }))).toBeUndefined();
    expect(parseLatestRelease(release({ tag_name: "nightly" }))).toBeUndefined();
    expect(parseLatestRelease({ message: "Not Found" })).toBeUndefined();
    expect(parseLatestRelease(null)).toBeUndefined();
  });
});

describe("checkForUpdate", () => {
  const now = 1_800_000_000_000;

  it("offers a newer release and remembers when it asked", async () => {
    const store = new MemoryStore();
    const fetchFn = vi.fn(async () => jsonResponse(release()));

    const update = await checkForUpdate({ store, fetch: fetchFn, currentVersion: "0.1.0", now });

    expect(update).toEqual({ version: "0.2.0", url: RELEASE_URL });
    expect(fetchFn).toHaveBeenCalledWith(LATEST_RELEASE_API, expect.anything());
    expect(await store.get(LAST_CHECK_KEY)).toEqual({
      checkedAt: now,
      latest: { version: "0.2.0", url: RELEASE_URL },
    });
  });

  it("offers nothing when the installed version is the latest", async () => {
    const store = new MemoryStore();
    const fetchFn = vi.fn(async () => jsonResponse(release()));
    expect(await checkForUpdate({ store, fetch: fetchFn, currentVersion: "0.2.0", now })).toBeUndefined();
  });

  it("asks GitHub at most once a day", async () => {
    const store = new MemoryStore();
    const fetchFn = vi.fn(async () => jsonResponse(release()));

    await checkForUpdate({ store, fetch: fetchFn, currentVersion: "0.1.0", now });
    const again = await checkForUpdate({
      store,
      fetch: fetchFn,
      currentVersion: "0.1.0",
      now: now + CHECK_INTERVAL_MS - 1,
    });
    expect(again?.version).toBe("0.2.0");
    expect(fetchFn).toHaveBeenCalledTimes(1);

    await checkForUpdate({ store, fetch: fetchFn, currentVersion: "0.1.0", now: now + CHECK_INTERVAL_MS });
    expect(fetchFn).toHaveBeenCalledTimes(2);
  });

  it("keeps the last answer when GitHub can't be reached", async () => {
    const store = new MemoryStore();
    await store.set(LAST_CHECK_KEY, { checkedAt: now - 2 * CHECK_INTERVAL_MS, latest: { version: "0.2.0", url: RELEASE_URL } });
    const offline = vi.fn(async () => {
      throw new TypeError("Failed to fetch");
    });

    const update = await checkForUpdate({ store, fetch: offline, currentVersion: "0.1.0", now });

    expect(update?.version).toBe("0.2.0");
    // Not recorded as a check: the next one asks again.
    expect(await store.get(LAST_CHECK_KEY)).toMatchObject({ checkedAt: now - 2 * CHECK_INTERVAL_MS });

    const limited = vi.fn(async () => jsonResponse({ message: "API rate limit exceeded" }, 403));
    expect((await checkForUpdate({ store, fetch: limited, currentVersion: "0.1.0", now }))?.version).toBe("0.2.0");
  });

  it("treats no published release as no update", async () => {
    const store = new MemoryStore();
    const fetchFn = vi.fn(async () => jsonResponse({ message: "Not Found" }, 404));
    expect(await checkForUpdate({ store, fetch: fetchFn, currentVersion: "0.1.0", now })).toBeUndefined();
    expect(await store.get(LAST_CHECK_KEY)).toEqual({ checkedAt: now });
  });

  it("stops offering a dismissed version, but offers the next one", async () => {
    const store = new MemoryStore();
    await dismissUpdate(store, "0.2.0");
    expect(await store.get(DISMISSED_KEY)).toBe("0.2.0");

    const v020 = vi.fn(async () => jsonResponse(release()));
    expect(await checkForUpdate({ store, fetch: v020, currentVersion: "0.1.0", now })).toBeUndefined();

    const v030 = vi.fn(async () =>
      jsonResponse(release({ tag_name: "v0.3.0", html_url: RELEASE_URL.replace("0.2.0", "0.3.0") })),
    );
    const update = await checkForUpdate({
      store,
      fetch: v030,
      currentVersion: "0.1.0",
      now: now + CHECK_INTERVAL_MS,
    });
    expect(update?.version).toBe("0.3.0");
  });

  it("ignores a stored answer it can't read", async () => {
    const store = new MemoryStore();
    await store.set(LAST_CHECK_KEY, { checkedAt: "yesterday", latest: 3 });
    const fetchFn = vi.fn(async () => jsonResponse(release()));
    expect((await checkForUpdate({ store, fetch: fetchFn, currentVersion: "0.1.0", now }))?.version).toBe("0.2.0");
    expect(fetchFn).toHaveBeenCalledTimes(1);
  });
});

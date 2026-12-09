import type { KeyValueStore } from "../scryfall/cache";

/**
 * "Nova versão disponível", for the extension loaded unpacked from a GitHub
 * release ("Carregar sem compactação" in Chrome and Edge, or a temporary
 * add-on in Firefox). Those installs never update themselves: the stores
 * update theirs, and Firefox updates the signed XPI from the releases through
 * the manifest's update_url. So only an unpacked install asks GitHub, at most
 * once every CHECK_INTERVAL_MS, and the deckbuilder shows a link to the new
 * release until it's installed or the user dismisses that version.
 */

export const LATEST_RELEASE_API =
  "https://api.github.com/repos/lucasfsanti/LigaMagic-Deckbuilder-Enhancer/releases/latest";

export const RELEASES_PAGE = "https://github.com/lucasfsanti/LigaMagic-Deckbuilder-Enhancer/releases/";

export const CHECK_INTERVAL_MS = 24 * 60 * 60 * 1000;

/** chrome.storage.local keys: the last answer from GitHub, and the version the user dismissed. */
export const LAST_CHECK_KEY = "updateCheck";
export const DISMISSED_KEY = "updateDismissed";

export interface AvailableUpdate {
  /** The new version, without the tag's "v": "0.2.0". */
  version: string;
  /** The release's page on GitHub, with the packages and how to update. */
  url: string;
}

interface LastCheck {
  checkedAt: number;
  latest?: AvailableUpdate;
}

/** major.minor.patch as numbers; undefined for anything else. */
export function parseVersion(version: string): [number, number, number] | undefined {
  const match = /^v?(\d+)\.(\d+)\.(\d+)(?:-[\w.]+)?$/.exec(version.trim());
  if (!match) return undefined;
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

/** Whether `candidate` is a later version than `current`; false when either can't be read. */
export function isNewer(candidate: string, current: string): boolean {
  const a = parseVersion(candidate);
  const b = parseVersion(current);
  if (!a || !b) return false;
  const difference = a.map((part, i) => part - b[i]!).find((delta) => delta !== 0);
  return (difference ?? 0) > 0;
}

/** The release in GitHub's "latest release" answer, if it's a published, readable one. */
export function parseLatestRelease(body: unknown): AvailableUpdate | undefined {
  if (typeof body !== "object" || body === null) return undefined;
  const release = body as Record<string, unknown>;
  if (release.draft === true || release.prerelease === true) return undefined;
  const tag = typeof release.tag_name === "string" ? release.tag_name : "";
  if (!parseVersion(tag)) return undefined;
  const version = tag.replace(/^v/, "");
  const url =
    typeof release.html_url === "string" && release.html_url.startsWith(RELEASES_PAGE)
      ? release.html_url
      : `${RELEASES_PAGE}tag/${encodeURIComponent(tag)}`;
  return { version, url };
}

function readLastCheck(value: unknown): LastCheck | undefined {
  if (typeof value !== "object" || value === null) return undefined;
  const check = value as Partial<LastCheck>;
  if (typeof check.checkedAt !== "number") return undefined;
  const latest = check.latest;
  const valid =
    latest === undefined ||
    (typeof latest === "object" && typeof latest.version === "string" && typeof latest.url === "string");
  return valid ? { checkedAt: check.checkedAt, latest } : undefined;
}

export interface UpdateCheckOptions {
  store: KeyValueStore;
  fetch: typeof fetch;
  /** The installed version (the manifest's). */
  currentVersion: string;
  now?: number;
}

/**
 * The latest release, if it's newer than the installed version and the user
 * hasn't dismissed it. GitHub is asked at most once every CHECK_INTERVAL_MS;
 * a failed request keeps the previous answer and tries again next time.
 */
export async function checkForUpdate({
  store,
  fetch: fetchFn,
  currentVersion,
  now = Date.now(),
}: UpdateCheckOptions): Promise<AvailableUpdate | undefined> {
  const last = readLastCheck(await store.get(LAST_CHECK_KEY));
  let latest = last?.latest;
  const age = last ? now - last.checkedAt : Infinity;
  if (!(age >= 0 && age < CHECK_INTERVAL_MS)) {
    try {
      const response = await fetchFn(LATEST_RELEASE_API, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (response.ok || response.status === 404) {
        // 404: nothing published yet.
        latest = response.ok ? parseLatestRelease(await response.json()) : undefined;
        await store.set(LAST_CHECK_KEY, { checkedAt: now, ...(latest ? { latest } : {}) });
      }
    } catch {
      // Offline or GitHub unreachable: keep the last answer.
    }
  }
  if (!latest || !isNewer(latest.version, currentVersion)) return undefined;
  if ((await store.get(DISMISSED_KEY)) === latest.version) return undefined;
  return latest;
}

/** Stops showing the notice for this version; a later one shows it again. */
export async function dismissUpdate(store: KeyValueStore, version: string): Promise<void> {
  await store.set(DISMISSED_KEY, version);
}

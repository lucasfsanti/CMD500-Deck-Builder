import { ScryfallClient } from "../lib/scryfall/client";
import { ChromeLocalStore } from "../lib/scryfall/cache";
import { checkForUpdate, dismissUpdate } from "../lib/updates/updates";
import { lookupCommander500DuelCategory } from "../lib/banlist/commander-500-duel";
import type { BackgroundRequest, BackgroundResponse } from "../lib/messaging/protocol";

const localStore = new ChromeLocalStore();
const scryfall = new ScryfallClient({ store: localStore });

/**
 * How the extension was installed: "development" when loaded unpacked (or as
 * a temporary add-on in Firefox), the only installs that don't update
 * themselves. management.getSelf needs no permission; the Android app's
 * stand-in for the extension APIs has no management at all.
 */
async function installType(): Promise<string | undefined> {
  try {
    const self = await chrome.management?.getSelf?.();
    return self?.installType;
  } catch {
    return undefined;
  }
}

export async function handleRequest(request: BackgroundRequest): Promise<BackgroundResponse> {
  switch (request.type) {
    case "lookupCard":
      return { type: "lookupCard", result: await scryfall.lookupCard(request.name) };
    case "lookupCards":
      return {
        type: "lookupCards",
        results: Object.fromEntries(await scryfall.lookupCards(request.names)),
      };
    case "lookupEligiblePrintings":
      return {
        type: "lookupEligiblePrintings",
        result: await scryfall.lookupEligiblePrintings(request.scryfallId),
      };
    case "lookupDuelCategory":
      return {
        type: "lookupDuelCategory",
        result: lookupCommander500DuelCategory(request.name),
      };
    case "checkForUpdate":
      return {
        type: "checkForUpdate",
        result:
          (await installType()) === "development"
            ? await checkForUpdate({
                store: localStore,
                fetch: (input, init) => fetch(input, init),
                currentVersion: chrome.runtime.getManifest().version,
              })
            : undefined,
      };
    case "dismissUpdate":
      await dismissUpdate(localStore, request.version);
      return { type: "dismissUpdate" };
  }
}

// Guarded so this module can be imported under test without a real MV3 runtime.
if (typeof chrome !== "undefined" && chrome.runtime?.onMessage) {
  chrome.runtime.onMessage.addListener((message: BackgroundRequest, _sender, sendResponse) => {
    handleRequest(message).then(sendResponse);
    return true; // keep the message channel open for the async response
  });
}

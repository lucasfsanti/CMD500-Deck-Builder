import * as esbuild from "esbuild";
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

// One build per browser family, each with its own manifest:
//   node scripts/build.mjs                    -> dist/          (Chrome, Edge)
//   node scripts/build.mjs --target=firefox   -> dist-firefox/  (Firefox)
//   node scripts/build.mjs --target=android   -> dist-android/  (the Android app's lmde.js)
// The Chromium manifest is public/manifest.json as it is; the Firefox one is
// derived from it by firefoxManifest() below.

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const watch = process.argv.includes("--watch");
const targetArg = process.argv.find((arg) => arg.startsWith("--target="));
const target = targetArg ? targetArg.slice("--target=".length) : "chromium";

const TARGETS = {
  chromium: { outdir: path.join(root, "dist"), esbuildTarget: "chrome110" },
  firefox: { outdir: path.join(root, "dist-firefox"), esbuildTarget: "firefox142" },
  android: { outdir: path.join(root, "dist-android"), esbuildTarget: "chrome110" },
};
if (!TARGETS[target]) {
  console.error(`Unknown --target=${target}; use one of: ${Object.keys(TARGETS).join(", ")}`);
  process.exit(1);
}
const { outdir, esbuildTarget } = TARGETS[target];

/** Firefox's add-on id: fixed, so updates and storage carry over between versions. */
const GECKO_ID = "ligamagic-deckbuilder-enhancer@lucasfsanti";

/**
 * The Firefox manifest: Firefox runs MV3 backgrounds as event pages
 * (background.scripts), not service workers; AMO needs a fixed add-on id and
 * the data-collection declaration: "websiteContent", required, since the
 * card names read from the deck page go to Scryfall's API for the extension
 * to work (no personal or browsing data leaves the browser); gecko_android,
 * so AMO offers it on Firefox for Android too (the deckbuilder's phone
 * layout), from the same version; and use_dynamic_url is a Chromium-only key.
 */
function firefoxManifest(base) {
  const manifest = structuredClone(base);
  manifest.background = { scripts: ["background.js"] };
  manifest.icons = { ...manifest.icons, 96: "icons/icon-96.png" };
  manifest.web_accessible_resources = manifest.web_accessible_resources.map(
    ({ use_dynamic_url: _chromiumOnly, ...entry }) => entry,
  );
  manifest.browser_specific_settings = {
    gecko: {
      id: GECKO_ID,
      strict_min_version: "142.0",
      data_collection_permissions: { required: ["websiteContent"] },
    },
    gecko_android: {
      strict_min_version: "142.0",
    },
  };
  return manifest;
}

rmSync(outdir, { recursive: true, force: true });
mkdirSync(outdir, { recursive: true });

const sharedOptions = {
  bundle: true,
  outdir,
  target: esbuildTarget,
  sourcemap: true,
  minify: !watch,
  logLevel: "info",
  loader: { ".json": "json", ".css": "text" },
};

// Classic scripts: the background script and the content script, which the
// browser loads as plain scripts.
const scriptOptions = {
  ...sharedOptions,
  entryPoints: {
    background: path.join(root, "src/background/service-worker.ts"),
    content: path.join(root, "src/content/content-script.ts"),
  },
  format: "iife",
};

// The deckbuilder UI chunk: an ES module that the content
// script imports lazily with import(chrome.runtime.getURL("ui.js")), only on
// deck and collection pages.
const uiOptions = {
  ...sharedOptions,
  entryPoints: { ui: path.join(root, "src/deckbuilder/ui-entry.tsx") },
  format: "esm",
};

// The Android app's one script: the content script, the background
// script's handler and the deckbuilder UI in a single classic script, which
// the app injects into LigaMagic's pages (see ../android). The extension
// APIs it uses come from src/android/chrome-shim.ts, injected in place of the
// `chrome` and `fetch` globals; no manifest and no other file.
const androidOptions = {
  ...sharedOptions,
  entryPoints: { lmde: path.join(root, "src/android/android-main.ts") },
  format: "iife",
  inject: [path.join(root, "src/android/chrome-shim.ts")],
};

const builds = target === "android" ? [androidOptions] : [scriptOptions, uiOptions];

if (watch) {
  for (const options of builds) {
    const ctx = await esbuild.context(options);
    await ctx.watch();
  }
  console.log("Watching for changes...");
} else {
  await Promise.all(builds.map((options) => esbuild.build(options)));
}

if (target !== "android") cpSync(path.join(root, "public"), outdir, { recursive: true });
if (target === "firefox") {
  const base = JSON.parse(readFileSync(path.join(root, "public/manifest.json"), "utf8"));
  writeFileSync(
    path.join(outdir, "manifest.json"),
    `${JSON.stringify(firefoxManifest(base), null, 2)}\n`,
  );
}

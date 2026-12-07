import * as esbuild from "esbuild";
import { cpSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const outdir = path.join(root, "dist");
const watch = process.argv.includes("--watch");

rmSync(outdir, { recursive: true, force: true });
mkdirSync(outdir, { recursive: true });

const sharedOptions = {
  bundle: true,
  outdir,
  target: "chrome110",
  sourcemap: true,
  minify: !watch,
  logLevel: "info",
  loader: { ".json": "json", ".css": "text" },
};

// Classic scripts: the service worker and the content script, which Chrome
// loads as plain scripts.
const scriptOptions = {
  ...sharedOptions,
  entryPoints: {
    background: path.join(root, "src/background/service-worker.ts"),
    content: path.join(root, "src/content/content-script.ts"),
  },
  format: "iife",
};

// The deckbuilder UI chunk (design Decision 2): an ES module that the content
// script imports lazily with import(chrome.runtime.getURL("ui.js")), only on
// deck and collection pages.
const uiOptions = {
  ...sharedOptions,
  entryPoints: { ui: path.join(root, "src/deckbuilder/ui-entry.tsx") },
  format: "esm",
};

if (watch) {
  for (const options of [scriptOptions, uiOptions]) {
    const ctx = await esbuild.context(options);
    await ctx.watch();
  }
  console.log("Watching for changes...");
} else {
  await Promise.all([esbuild.build(scriptOptions), esbuild.build(uiOptions)]);
}

cpSync(path.join(root, "public"), outdir, { recursive: true });
if (!existsSync(path.join(outdir, "icons"))) {
  mkdirSync(path.join(outdir, "icons"), { recursive: true });
}

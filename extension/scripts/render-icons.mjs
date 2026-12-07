// Renders the extension icon (assets/icon.svg, and assets/icon-small.svg for
// the 16 and 32 px sizes, where the small sparkles would only add noise) into
// the PNGs the manifests point to (public/icons/) and the store listing logo
// (store/). Run it after changing an icon SVG and commit the PNGs, so the
// regular build needs no rasterizer.
//
//   npm install --no-save playwright
//   node scripts/render-icons.mjs
//
// It drives the installed Microsoft Edge, like the verify-* scripts; set
// LMDE_CHANNEL for another browser.
import { chromium } from "playwright";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const full = readFileSync(path.join(root, "assets/icon.svg"), "utf8");
const small = readFileSync(path.join(root, "assets/icon-small.svg"), "utf8");

const outputs = [
  { file: "public/icons/icon-16.png", size: 16, svg: small },
  { file: "public/icons/icon-32.png", size: 32, svg: small },
  { file: "public/icons/icon-48.png", size: 48, svg: full },
  { file: "public/icons/icon-96.png", size: 96, svg: full },
  { file: "public/icons/icon-128.png", size: 128, svg: full },
  { file: "store/logo-300.png", size: 300, svg: full },
];

const channel = process.env.LMDE_CHANNEL ?? "msedge";
const browser = await chromium.launch(channel === "chromium" ? {} : { channel });
try {
  for (const { file, size, svg } of outputs) {
    const page = await browser.newPage({ viewport: { width: size, height: size } });
    const sized = svg.replace("<svg ", `<svg width="${size}" height="${size}" `);
    await page.setContent(
      `<html><body style="margin:0;background:transparent">${sized}</body></html>`,
    );
    const target = path.join(root, file);
    mkdirSync(path.dirname(target), { recursive: true });
    await page.locator("svg").screenshot({ path: target, omitBackground: true });
    await page.close();
    console.log(`${file} (${size}x${size})`);
  }
} finally {
  await browser.close();
}

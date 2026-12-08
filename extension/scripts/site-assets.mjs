// Renders the images of the public landing page (docs/index.html) into
// docs/assets/:
//   shot-*.jpg      the raw captures in store/raw/, without the browser's
//                   scrollbar and mouse pointer, as compressed JPEGs
//   og-image.png    1200×630 social preview (Open Graph, Twitter, WhatsApp)
//   icon.svg, icon-*.png  favicon and touch icon
//
//   npm install --no-save playwright
//   node scripts/site-assets.mjs
//
// It drives the installed Microsoft Edge, like store-assets.mjs; set
// LMDE_CHANNEL for another browser.
import { chromium } from "playwright";
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const storeDir = path.join(root, "store");
const outDir = path.join(path.dirname(root), "docs", "assets");
mkdirSync(outDir, { recursive: true });

const channel = process.env.LMDE_CHANNEL ?? "msedge";
const browser = await chromium.launch(channel === "chromium" ? {} : { channel });

/** Same captures and pointer covers as store-assets.mjs (raw-capture pixels). */
const SHOTS = [
  { raw: "1-lista.jpg", out: "shot-lista.jpg", cover: [792, 704, 24, 27] },
  { raw: "2-visual.jpg", out: "shot-visual.jpg", cover: [792, 704, 24, 27] },
  { raw: "3-menu.jpg", out: "shot-menu.jpg" },
  { raw: "4-cor.jpg", out: "shot-cor.jpg", cover: [792, 704, 24, 27] },
];
const RAW_WIDTH = 1568;
const RAW_HEIGHT = 731;
const RAW_CROP_RIGHT = 14;
const WIDTH = RAW_WIDTH - RAW_CROP_RIGHT;

try {
  for (const { raw, out, cover } of SHOTS) {
    const image = readFileSync(path.join(storeDir, "raw", raw)).toString("base64");
    const coverBox = cover
      ? `<div style="position:absolute;background:#fff;left:${cover[0]}px;top:${cover[1]}px;width:${cover[2]}px;height:${cover[3]}px"></div>`
      : "";
    const page = await browser.newPage({ viewport: { width: WIDTH, height: RAW_HEIGHT } });
    await page.setContent(`<!doctype html><body style="margin:0;overflow:hidden;position:relative">
      <img src="data:image/jpeg;base64,${image}" style="display:block">${coverBox}</body>`);
    await page.screenshot({ path: path.join(outDir, out), type: "jpeg", quality: 80 });
    await page.close();
  }

  const icon = readFileSync(path.join(root, "assets", "icon.svg"), "utf8");
  const shot = readFileSync(path.join(storeDir, "raw", "1-lista.jpg")).toString("base64");
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(`<!doctype html><html><head>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@700;800&display=block">
    <style>
      body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #ff5a00; color: #fff;
        font-family: "Open Sans", "Segoe UI", sans-serif; position: relative; }
      .text { position: absolute; left: 72px; top: 70px; width: 600px; }
      .icon { width: 72px; height: 72px; }
      h1 { font-size: 58px; line-height: 1.05; margin: 28px 0 20px; font-weight: 800; }
      p { font-size: 27px; line-height: 1.35; margin: 0; font-weight: 700; }
      .shot { position: absolute; left: 700px; top: 120px; width: 900px; border-radius: 14px;
        box-shadow: 0 20px 60px rgba(0,0,0,.28); }
    </style></head><body>
    <div class="text"><div class="icon">${icon}</div>
      <h1>LigaMagic Deckbuilder Enhancer</h1>
      <p>Monte e valide decks na LigaMagic: legalidade, orçamento do Commander 500 e gráficos em tempo real.</p>
    </div>
    <img class="shot" src="data:image/jpeg;base64,${shot}">
  </body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(outDir, "og-image.png") });
  await page.close();
} finally {
  await browser.close();
}

copyFileSync(path.join(root, "assets", "icon.svg"), path.join(outDir, "icon.svg"));
for (const size of [32, 128]) {
  copyFileSync(path.join(root, "public", "icons", `icon-${size}.png`), path.join(outDir, `icon-${size}.png`));
}

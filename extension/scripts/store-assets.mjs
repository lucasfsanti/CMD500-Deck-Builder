// Renders the store listing images into store/:
//   screenshot-1..4.png  1280×800: each capture in store/raw/ scaled into an
//                        orange frame under a short caption
//   promo-440x280.png    the small promo tile (Chrome, Edge)
//   marquee-1400x560.png the marquee promo tile (Chrome, optional)
//
// The raw captures are taken by hand in a real browser on a live, public
// LigaMagic deck page (LigaMagic's Cloudflare blocks automated browsers), at
// a 1568×731 viewport, with the signed-in account name hidden from the
// header. To refresh one, replace its file in store/raw/, keeping the size,
// and update the caption and cursor cover below.
//
//   npm install --no-save playwright
//   node scripts/store-assets.mjs
//
// It drives the installed Microsoft Edge, like the verify-* scripts; set
// LMDE_CHANNEL for another browser.
import { chromium } from "playwright";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const storeDir = path.join(root, "store");
mkdirSync(storeDir, { recursive: true });

const channel = process.env.LMDE_CHANNEL ?? "msedge";
const browser = await chromium.launch(channel === "chromium" ? {} : { channel });

const FONT = `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@700;800&display=block">`;

/**
 * Captures in store/raw/ (1568×731) and their captions. `cover` hides the
 * mouse pointer, in raw-capture pixels, with the white of the deckbuilder's
 * footer it rests on.
 */
const SCREENSHOTS = [
  { raw: "1-lista.jpg", caption: "Edite seus decks na LigaMagic com validação em tempo real", cover: [792, 704, 24, 27] },
  { raw: "2-visual.jpg", caption: "Alterne entre lista e visual, com a arte das cartas", cover: [792, 704, 24, 27] },
  { raw: "3-menu.jpg", caption: "Mova, ajuste e consulte cartas com um clique" },
  { raw: "4-cor.jpg", caption: "Agrupe e ordene as cartas do jeito que preferir", cover: [792, 704, 24, 27] },
];
const RAW_WIDTH = 1568;
const RAW_HEIGHT = 731;
/** The browser's scrollbar, cut off the right edge. */
const RAW_CROP_RIGHT = 14;
const SHOT_WIDTH = 1200;

try {
  for (const [index, { raw, caption, cover }] of SCREENSHOTS.entries()) {
    const image = readFileSync(path.join(storeDir, "raw", raw)).toString("base64");
    const k = SHOT_WIDTH / (RAW_WIDTH - RAW_CROP_RIGHT);
    const coverBox = cover
      ? `<div style="position:absolute;background:#fff;left:${cover[0] * k}px;top:${cover[1] * k}px;width:${cover[2] * k}px;height:${cover[3] * k}px"></div>`
      : "";
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    await page.setContent(`<!doctype html><html><head>${FONT}<style>
      body { margin: 0; width: 1280px; height: 800px; background: #ff5a00; color: #fff;
        font-family: "Open Sans", "Segoe UI", sans-serif; display: flex; flex-direction: column;
        align-items: center; justify-content: center; gap: 36px; padding: 0 40px; box-sizing: border-box; }
      h1 { margin: 0; font-size: 36px; font-weight: 800; text-align: center; line-height: 1.25; }
      .shot { position: relative; width: ${SHOT_WIDTH}px; height: ${Math.round(RAW_HEIGHT * k)}px;
        border-radius: 10px; overflow: hidden;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25); }
      .shot img { display: block; width: ${Math.round(RAW_WIDTH * k)}px; }
    </style></head><body><h1>${caption}</h1>
      <div class="shot"><img src="data:image/jpeg;base64,${image}">${coverBox}</div></body></html>`);
    await page.evaluate(() => document.fonts.ready);
    const name = `screenshot-${index + 1}.png`;
    await page.screenshot({ path: path.join(storeDir, name) });
    console.log(`store/${name}`);
    await page.close();
  }

  // Promo tiles: the icon's card and sparkle on LigaMagic orange, with the
  // name and what it does. White bold text at these sizes is large text
  // (3:1 is enough on #ff5a00).
  const icon = readFileSync(path.join(root, "assets/icon.svg"), "utf8");
  for (const { name, width, height, iconSize, title, tagline, text } of [
    { name: "promo-440x280.png", width: 440, height: 280, iconSize: 150, title: 30, tagline: 19,
      text: "Edite decks na LigaMagic com validação em tempo&nbsp;real" },
    { name: "marquee-1400x560.png", width: 1400, height: 560, iconSize: 340, title: 68, tagline: 36,
      text: "Uma experiência melhor ao editar decks na LigaMagic, com validação em tempo&nbsp;real" },
  ]) {
    const tile = await browser.newPage({ viewport: { width, height } });
    await tile.setContent(`<!doctype html><html><head>${FONT}
      <style>
        body { margin: 0; width: ${width}px; height: ${height}px; background: #ff5a00; color: #fff;
          font-family: "Open Sans", "Segoe UI", sans-serif; display: flex; align-items: center;
          gap: ${Math.round(width * 0.04)}px; padding: 0 ${Math.round(width * 0.06)}px; box-sizing: border-box; }
        svg { width: ${iconSize}px; height: ${iconSize}px; flex: none; }
        h1 { margin: 0; font-size: ${title}px; font-weight: 800; line-height: 1.1; }
        p { margin: ${Math.round(title * 0.35)}px 0 0; font-size: ${tagline}px; font-weight: 700; line-height: 1.3; }
      </style></head><body>${icon}<div>
        <h1>Deckbuilder Enhancer</h1>
        <p>${text}</p>
      </div></body></html>`);
    await tile.evaluate(() => document.fonts.ready);
    await tile.screenshot({ path: path.join(storeDir, name) });
    console.log(`store/${name}`);
    await tile.close();
  }
} finally {
  await browser.close();
}

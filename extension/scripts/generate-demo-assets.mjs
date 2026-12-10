import * as esbuild from "esbuild";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

/**
 * One-off tool (not shipped in the demo bundle) that makes the demo fully
 * offline:
 * - writes src/demo/demo-search-cards.json, the cards the demo's simulated
 *   search finds (SEARCH_POOL below), with their Scryfall data;
 * - downloads every card image the demo shows (the sample deck's and the
 *   search pool's) to demo/cards/, named by demoCardImagePath;
 * - downloads every mana symbol they use, from LigaMagic's symbol set, to
 *   demo/symbols/.
 * build-demo.mjs copies both folders next to the built demo.
 * On Windows, the search pool's Scryfall images are scaled down to the size
 * of LigaMagic's. Run again after changing SEARCH_POOL or the sample deck:
 *   node scripts/generate-demo-assets.mjs
 */

const SEARCH_POOL = [
  // Lands
  "Plains", "Mountain", "Wastes", "Exotic Orchard", "Reliquary Tower", "Terramorphic Expanse", "Myriad Landscape",
  "Ash Barrens", "Bojuka Bog", "Thriving Grove", "Opulent Palace", "Jungle Hollow", "Dismal Backwater",
  "Simic Growth Chamber", "Golgari Rot Farm", "Dimir Aqueduct", "Temple of Malady", "Temple of Deceit",
  "Sunken Hollow", "Command Beacon",
  // Artifacts
  "Mind Stone", "Fellwar Stone", "Thought Vessel", "Wayfarer's Bauble", "Commander's Sphere", "Simic Signet",
  "Golgari Signet", "Dimir Signet", "Skullclamp", "Solemn Simulacrum", "Burnished Hart", "Darksteel Ingot",
  "Lightning Greaves", "Whispersilk Cloak", "Mithril Coat",
  // Green
  "Birds of Paradise", "Craterhoof Behemoth", "Cultivate", "Kodama's Reach", "Rampant Growth", "Farseek",
  "Nature's Lore", "Three Visits", "Harmonize", "Eternal Witness", "Elvish Visionary", "Wood Elves",
  "Sakura-Tribe Elder", "Beast Whisperer", "Guardian Project", "Return of the Wildspeaker", "Heroic Intervention",
  "Krosan Grip", "Nature's Claim", "Regrowth", "Sylvan Library", "Elvish Champion", "Elvish Warmaster",
  "Heritage Druid", "Nettle Sentinel", "Wellwisher", "Elvish Piper", "Joraga Treespeaker", "Llanowar Tribe",
  "Ezuri's Predation", "Pathbreaker Ibex", "Overrun", "Tamiyo's Safekeeping",
  // Blue
  "Brainstorm", "Ponder", "Preordain", "Opt", "Rhystic Study", "Mystic Remora", "Swan Song", "Negate",
  "Pongify", "Rapid Hybridization", "Cyclonic Rift", "Mulldrifter", "Talrand, Sky Summoner",
  "Reconnaissance Mission", "Fierce Guardianship", "Memory Lapse", "Impulse",
  // Black
  "Demonic Tutor", "Vampiric Tutor", "Phyrexian Arena", "Night's Whisper", "Sign in Blood", "Read the Bones",
  "Toxic Deluge", "Feed the Swarm", "Deadly Rollick", "Viscera Seer", "Village Rites", "Grave Pact",
  "Animate Dead", "Reanimate", "Gray Merchant of Asphodel", "Bloodline Pretender",
  // White
  "Swords to Plowshares", "Path to Exile", "Wrath of God", "Smothering Tithe", "Esper Sentinel",
  "Generous Gift", "Enlightened Tutor", "Teferi's Protection",
  // Red
  "Lightning Bolt", "Chaos Warp", "Blasphemous Act", "Jeska's Will", "Dockside Extortionist", "Faithless Looting",
  // Multicolor
  "Growth Spiral", "Mystic Snake", "Kruphix, God of Horizons", "Tatyova, Benthic Druid", "Pest Infestation",
  "Deathrite Shaman", "Grim Flayer", "Meren of Clan Nel Toth", "Glissa, the Traitor", "Baleful Strix",
  "Notion Thief", "Tasigur, the Golden Fang", "Muldrotha, the Gravetide", "Sultai Charm", "Kaya's Guile",
];

const extensionRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const demoDir = path.join(extensionRoot, "demo");
const USER_AGENT = "LigaMagicDeckbuilderEnhancer-DemoAssets/1.0";
const SYMBOL_BASE = "https://www.ligamagic.com.br/arquivos/img/mtg/symb";

const politeFetch = (input, init = {}) =>
  fetch(input, { ...init, headers: { ...(init.headers ?? {}), "User-Agent": USER_AGENT, Accept: "*/*" } });

// Bundle the real Scryfall client and the demo's image naming (TS) and import them.
const work = mkdtempSync(path.join(tmpdir(), "demo-assets-"));
const entry = path.join(work, "entry.ts");
writeFileSync(
  entry,
  `export { ScryfallClient } from ${JSON.stringify(path.join(extensionRoot, "src/lib/scryfall/client.ts"))};
   export { demoCardImagePath } from ${JSON.stringify(path.join(extensionRoot, "src/demo/demo-assets.ts"))};`,
);
const bundle = path.join(work, "entry.mjs");
await esbuild.build({ entryPoints: [entry], bundle: true, platform: "node", format: "esm", outfile: bundle, logLevel: "warning" });
const { ScryfallClient, demoCardImagePath } = await import(pathToFileURL(bundle).href);

// The search pool's Scryfall data. A name the sample deck already has is left out.
const deck = JSON.parse(readFileSync(path.join(extensionRoot, "src/demo/real-deck-data.json"), "utf8"));
const deckNames = new Set(deck.map((c) => c.name));
const poolNames = [...new Set(SEARCH_POOL)].filter((n) => !deckNames.has(n) || ["Plains", "Mountain", "Wastes"].includes(n));
const found = await new ScryfallClient({ fetchImpl: politeFetch }).lookupCards(poolNames);
const pool = poolNames.map((name) => {
  const result = found.get(name);
  if (result?.status !== "ok") throw new Error(`Not found on Scryfall: ${name} (${result?.status})`);
  return result.card;
});
writeFileSync(path.join(extensionRoot, "src/demo/demo-search-cards.json"), JSON.stringify(pool, null, 2) + "\n");
console.log(`${pool.length} search cards`);

async function download(url, file) {
  if (existsSync(file)) return false;
  const response = await politeFetch(url);
  if (!response.ok) throw new Error(`${response.status} for ${url}`);
  writeFileSync(file, Buffer.from(await response.arrayBuffer()));
  await new Promise((resolve) => setTimeout(resolve, 100));
  return true;
}

// Card images: the sample deck's as LigaMagic shows them; the pool's from Scryfall.
mkdirSync(path.join(demoDir, "cards"), { recursive: true });
const scaled = [];
for (const card of deck) {
  const url = card.pageImageUrl ?? card.enrichment?.imageUrl;
  if (url) await download(url, path.join(demoDir, demoCardImagePath(card.name)));
}
for (const card of pool) {
  const file = path.join(demoDir, demoCardImagePath(card.name));
  if (card.imageUrl && (await download(card.imageUrl, file))) scaled.push(file);
}
if (scaled.length > 0 && process.platform === "win32") {
  // 488×680 Scryfall scans to LigaMagic's 336-pixel width, as JPEG quality 82.
  const script = `
Add-Type -AssemblyName System.Drawing
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$params = New-Object System.Drawing.Imaging.EncoderParameters 1
$params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality, [long]82)
foreach ($file in $args) {
  $src = [System.Drawing.Image]::FromFile($file)
  $w = 336; $h = [int]($src.Height * $w / $src.Width)
  $dst = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($dst)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.DrawImage($src, 0, 0, $w, $h)
  $g.Dispose(); $src.Dispose()
  $dst.Save($file, $codec, $params); $dst.Dispose()
}`;
  const ps1 = path.join(work, "scale.ps1");
  writeFileSync(ps1, script);
  execFileSync("powershell.exe", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", ps1, ...scaled], { stdio: "inherit" });
}

// Mana symbols, from LigaMagic's set, as the extension shows them.
const symbols = new Set();
const addAll = (codes) => codes?.forEach((code) => symbols.add(code));
for (const card of deck) {
  addAll(card.pageManaCostSymbols);
  card.enrichment?.faceManaCosts?.forEach(addAll);
  addAll(card.enrichment?.manaCost);
}
for (const card of pool) {
  addAll(card.manaCost);
  card.faceManaCosts?.forEach(addAll);
}
// The six colors, for the filter's color chips and the charts' color rows.
addAll(["W", "U", "B", "R", "G", "C"]);
mkdirSync(path.join(demoDir, "symbols"), { recursive: true });
for (const code of symbols) await download(`${SYMBOL_BASE}/${encodeURIComponent(code)}.svg`, path.join(demoDir, "symbols", `${code}.svg`));
console.log(`${symbols.size} mana symbols: ${[...symbols].sort().join(" ")}`);

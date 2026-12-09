// Writes the update manifest Firefox reads from the GitHub build's
// update_url (scripts/build.mjs, target firefox-github): the version in the
// release and where its signed XPI is, with the XPI's hash.
//
//   node scripts/firefox-update-manifest.mjs <signed.xpi> <tag> <out.json>
//
// The release workflow attaches both files to the release; the update_url
// points at releases/latest/download/firefox-updates.json, so Firefox always
// reads the latest release's.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPOSITORY = "lucasfsanti/LigaMagic-Deckbuilder-Enhancer";
const GECKO_GITHUB_ID = "ligamagic-deckbuilder-enhancer-github@lucasfsanti";

/** The XPI's name on the release. */
export function xpiName(version) {
  return `ligamagic-deckbuilder-enhancer-${version}-firefox.xpi`;
}

export function updateManifest({ tag, sha256 }) {
  const version = tag.replace(/^v/, "");
  return {
    addons: {
      [GECKO_GITHUB_ID]: {
        updates: [
          {
            version,
            update_link: `https://github.com/${REPOSITORY}/releases/download/${tag}/${xpiName(version)}`,
            update_hash: `sha256:${sha256}`,
          },
        ],
      },
    },
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [xpi, tag, out] = process.argv.slice(2);
  if (!xpi || !/^v\d+\.\d+\.\d+$/.test(tag ?? "") || !out) {
    console.error("Usage: node scripts/firefox-update-manifest.mjs <signed.xpi> <vX.Y.Z> <out.json>");
    process.exit(1);
  }
  const sha256 = createHash("sha256").update(readFileSync(xpi)).digest("hex");
  writeFileSync(out, `${JSON.stringify(updateManifest({ tag, sha256 }), null, 2)}\n`);
  console.log(`${path.basename(out)}: ${tag}, sha256 ${sha256}`);
}

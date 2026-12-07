// Builds both browser targets and writes the store uploads to release/:
//   <name>-<version>-chromium.zip  Chrome Web Store and Microsoft Edge Add-ons
//   <name>-<version>-firefox.zip   addons.mozilla.org
//   <name>-<version>-source.zip    the source AMO asks for, since the shipped
//                                  scripts are bundled and minified: the
//                                  committed extension/ folder (git archive),
//                                  so commit before packaging
// Source maps stay out of the store zips.
import { execSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const release = path.join(root, "release");
const { name, version } = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));
const manifestVersion = JSON.parse(
  readFileSync(path.join(root, "public/manifest.json"), "utf8"),
).version;
if (manifestVersion !== version) {
  console.error(
    `package.json (${version}) and public/manifest.json (${manifestVersion}) disagree on the version.`,
  );
  process.exit(1);
}

const run = (command) => execSync(command, { cwd: root, stdio: "inherit" });

const dirty = execSync("git status --porcelain -- .", { cwd: root, encoding: "utf8" }).trim();
if (dirty) {
  console.warn("Warning: extension/ has uncommitted changes; the source zip holds the last commit only.");
}

mkdirSync(release, { recursive: true });
for (const [target, dir] of [
  ["chromium", "dist"],
  ["firefox", "dist-firefox"],
]) {
  run(`node scripts/build.mjs --target=${target}`);
  run(
    `npx web-ext build --source-dir ${dir} --artifacts-dir release` +
      ` --filename ${name}-${version}-${target}.zip --ignore-files "**/*.map" --overwrite-dest`,
  );
}
// From the repository root: run from extension/, git archive keeps only the
// paths under the current folder, which HEAD:extension's tree doesn't have.
execSync(
  `git archive --format=zip --output "${path.join(release, `${name}-${version}-source.zip`)}" HEAD:extension`,
  { cwd: path.dirname(root), stdio: "inherit" },
);
console.log(`Packages written to ${path.relative(process.cwd(), release) || "."}/`);

// Sends a packaged version to a store and submits it for review.
//
//   node scripts/publish-store.mjs chrome <zip>
//   node scripts/publish-store.mjs edge <zip>
//
// Credentials come from the environment (GitHub secrets in the Stores
// workflow):
//   chrome: CWS_SERVICE_ACCOUNT_JSON (the service account's JSON key),
//           CWS_PUBLISHER_ID, CWS_ITEM_ID (optional, defaults to ours)
//   edge:   EDGE_CLIENT_ID, EDGE_API_KEY, EDGE_PRODUCT_ID
// Firefox goes through `web-ext sign` in the workflow instead.
//
// Both stores review every version: this submits it, and the store
// publishes it once the review passes.
import { createSign } from "node:crypto";
import { readFileSync } from "node:fs";

const CWS_ITEM_ID = "apoofalmhceohobmgfmkiiliopfdfdkh";
// Overridable so the flow can be exercised against a local mock.
const CWS_API = process.env.CWS_API_BASE ?? "https://chromewebstore.googleapis.com";
const GOOGLE_TOKEN_URL = process.env.GOOGLE_TOKEN_URL;
const EDGE_API = process.env.EDGE_API_BASE ?? "https://api.addons.microsoftedge.microsoft.com";
const POLL_MS = Number(process.env.PUBLISH_POLL_MS ?? 5000);
const POLL_TRIES = 60;

const [store, zipPath] = process.argv.slice(2);
if (!["chrome", "edge"].includes(store) || !zipPath) {
  console.error("Usage: node scripts/publish-store.mjs <chrome|edge> <zip>");
  process.exit(2);
}

function env(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name}.`);
  return value;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function request(url, init, what) {
  const response = await fetch(url, init);
  const text = await response.text();
  if (!response.ok) {
    throw new Error(`${what} failed: HTTP ${response.status} ${text}`);
  }
  return { response, body: text ? safeJson(text) : null };
}

function safeJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

const base64url = (data) => Buffer.from(data).toString("base64url");

/** An OAuth access token for the service account, from a signed JWT. */
async function googleAccessToken(key) {
  const now = Math.floor(Date.now() / 1000);
  const tokenUrl = GOOGLE_TOKEN_URL ?? key.token_uri ?? "https://oauth2.googleapis.com/token";
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = base64url(
    JSON.stringify({
      iss: key.client_email,
      scope: "https://www.googleapis.com/auth/chromewebstore",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    }),
  );
  const signature = createSign("RSA-SHA256").update(`${header}.${claims}`).sign(key.private_key, "base64url");
  const { body } = await request(
    tokenUrl,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
        assertion: `${header}.${claims}.${signature}`,
      }),
    },
    "Google token exchange",
  );
  return body.access_token;
}

async function publishChrome(zip) {
  const key = JSON.parse(env("CWS_SERVICE_ACCOUNT_JSON"));
  const publisher = env("CWS_PUBLISHER_ID");
  const item = process.env.CWS_ITEM_ID || CWS_ITEM_ID;
  const auth = { Authorization: `Bearer ${await googleAccessToken(key)}` };
  const itemPath = `v2/publishers/${publisher}/items/${item}`;

  console.log(`Chrome Web Store: uploading to item ${item}`);
  let { body } = await request(
    `${CWS_API}/upload/${itemPath}:upload`,
    { method: "POST", headers: auth, body: zip },
    "Upload",
  );
  let state = body.uploadState;
  for (let i = 0; state === "IN_PROGRESS" && i < POLL_TRIES; i++) {
    await sleep(POLL_MS);
    ({ body } = await request(`${CWS_API}/${itemPath}:fetchStatus`, { headers: auth }, "Upload status"));
    state = body.lastAsyncUploadState;
  }
  if (state !== "SUCCEEDED") {
    throw new Error(`Upload did not succeed (state ${state}): ${JSON.stringify(body)}`);
  }
  console.log(`Uploaded version ${body.crxVersion ?? "(unknown)"}`);

  ({ body } = await request(
    `${CWS_API}/${itemPath}:publish`,
    { method: "POST", headers: { ...auth, "Content-Type": "application/json" }, body: "{}" },
    "Publish",
  ));
  console.log(`Submitted for review: state ${body.state}`);
  for (const warning of body.warningInfo?.warnings ?? []) {
    console.log(`::warning::Chrome Web Store: ${warning.reason}: ${warning.description}`);
  }
}

/** Polls an Edge operation until it leaves InProgress. */
async function edgeOperation(url, headers, what) {
  for (let i = 0; i < POLL_TRIES; i++) {
    const { body } = await request(url, { headers }, what);
    if (body.status !== "InProgress") {
      if (body.status !== "Succeeded") {
        throw new Error(`${what} ${body.status}: ${JSON.stringify(body)}`);
      }
      return body;
    }
    await sleep(POLL_MS);
  }
  throw new Error(`${what} still in progress after ${(POLL_TRIES * POLL_MS) / 1000}s.`);
}

/** The operation id from a 202's Location header (an id or a path ending in one). */
function operationId(response) {
  const location = response.headers.get("location");
  if (!location) throw new Error("The response has no Location header.");
  return location.split("/").filter(Boolean).pop();
}

async function publishEdge(zip, version) {
  const product = env("EDGE_PRODUCT_ID");
  const headers = { Authorization: `ApiKey ${env("EDGE_API_KEY")}`, "X-ClientID": env("EDGE_CLIENT_ID") };
  const base = `${EDGE_API}/v1/products/${product}/submissions`;

  console.log(`Edge Add-ons: uploading to product ${product}`);
  let { response } = await request(
    `${base}/draft/package`,
    { method: "POST", headers: { ...headers, "Content-Type": "application/zip" }, body: zip },
    "Upload",
  );
  await edgeOperation(`${base}/draft/package/operations/${operationId(response)}`, headers, "Upload");
  console.log("Uploaded");

  ({ response } = await request(
    base,
    {
      method: "POST",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({
        notes: `Version ${version}. Source and build steps: https://github.com/lucasfsanti/LigaMagic-Deckbuilder-Enhancer`,
      }),
    },
    "Publish",
  ));
  await edgeOperation(`${base}/operations/${operationId(response)}`, headers, "Publish");
  console.log("Submitted for review");
}

const zip = readFileSync(zipPath);
const version = /-(\d+\.\d+\.\d+)-/.exec(zipPath)?.[1] ?? "?";
try {
  if (store === "chrome") await publishChrome(zip);
  else await publishEdge(zip, version);
} catch (error) {
  console.error(`::error::${store}: ${error.message}`);
  process.exit(1);
}

// Read-only check. Writes nothing to Supabase. Never prints keys.
// Usage (from project root, with `next start` running):
//   node scripts/regress-check.mjs [baseUrl]
import fs from "node:fs";

const BASE = process.argv[2] || "http://127.0.0.1:3000";

// --- load .env.local ---
const env = {};
try {
  for (const line of fs.readFileSync(".env.local", "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
} catch {
  console.log("ERROR: could not read .env.local (run from project root)");
  process.exit(1);
}

const urlKey = Object.keys(env).find((k) => /SUPABASE.*URL/i.test(k));
const keyName =
  Object.keys(env).find((k) => /SERVICE/i.test(k)) ||
  Object.keys(env).find((k) => /ANON|PUBLISHABLE/i.test(k));

console.log("=== 1. ENV ===");
console.log("Supabase env var names found:",
  Object.keys(env).filter((k) => /SUPABASE/i.test(k)).join(", ") || "(none)");
if (!urlKey || !keyName) {
  console.log("ERROR: could not find a Supabase URL and key in .env.local");
  process.exit(1);
}
const url = env[urlKey].replace(/\/$/, "");
const key = env[keyName];
console.log("Using URL var:", urlKey, "-> host:", new URL(url).host);
console.log("Using key var:", keyName, "(value hidden)");
console.log("Other env var names:",
  Object.keys(env).filter((k) => !/SUPABASE/i.test(k)).join(", ") || "(none)");

const headers = { apikey: key, Authorization: `Bearer ${key}` };

// --- schema ---
console.log("\n=== 2. TABLES AND COLUMNS ===");
let tables = [];
try {
  const r = await fetch(`${url}/rest/v1/`, { headers });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const spec = await r.json();
  const defs = spec.definitions || spec.components?.schemas || {};
  tables = Object.keys(defs);
  for (const t of tables) {
    const props = defs[t].properties || {};
    console.log(`- ${t}: ${Object.keys(props).join(", ")}`);
  }
  if (!tables.length) console.log("(no tables exposed)");
} catch (e) {
  console.log("Could not read schema:", e.message,
    "(a service-role key is usually needed for this)");
}

// --- row counts ---
async function counts() {
  const out = {};
  for (const t of tables) {
    try {
      const r = await fetch(`${url}/rest/v1/${encodeURIComponent(t)}?select=*`, {
        method: "HEAD",
        headers: { ...headers, Prefer: "count=exact" },
      });
      const cr = r.headers.get("content-range") || "";
      out[t] = r.ok ? Number(cr.split("/")[1]) : `HTTP ${r.status}`;
    } catch (e) {
      out[t] = `error: ${e.message}`;
    }
  }
  return out;
}

const before = await counts();
console.log("\nRow counts BEFORE:", JSON.stringify(before));

// --- invalid token ---
console.log("\n=== 3. INVALID TOKEN ===");
const bad = `${BASE}/r/not-a-real-token`;
try {
  const r = await fetch(bad, { redirect: "manual" });
  const html = await r.text();
  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  console.log("GET", bad);
  console.log("Status:", r.status);
  console.log("Robots meta:",
    (html.match(/<meta[^>]*name="robots"[^>]*>/i) || ["(none found)"])[0]);
  console.log("X-Robots-Tag header:", r.headers.get("x-robots-tag") || "(none)");
  console.log("Visible text (first 300 chars):", text.slice(0, 300));
} catch (e) {
  console.log("ERROR requesting", bad, "->", e.message,
    "\nIs `next start` running?");
}

// --- diff ---
console.log("\n=== 4. DID ANYTHING CHANGE? ===");
const after = await counts();
console.log("Row counts AFTER: ", JSON.stringify(after));
const changed = tables.filter((t) => before[t] !== after[t]);
console.log(changed.length
  ? "CHANGED TABLES: " + changed.join(", ")
  : "No row counts changed.");

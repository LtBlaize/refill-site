// Read-only. Writes nothing. Never prints full tokens or keys.
// Usage (project root): node scripts/regress-inspect.mjs
import fs from "node:fs";
console.log("starting... (each request times out after 15s)");

const env = {};
for (const line of fs.readFileSync(".env.local", "utf8").split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*?)\s*$/);
  if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, "");
}
const url = env.SUPABASE_URL.replace(/\/$/, "");
const key = env.SUPABASE_SERVICE_KEY;
const headers = { apikey: key, Authorization: `Bearer ${key}` };

async function get(path) {
  let r;
  try { r = await fetch(`${url}/rest/v1/${path}`, { headers, signal: AbortSignal.timeout(15000) }); }
  catch (e) { return { error: "request failed: " + e.message }; }
  if (!r.ok) return { error: `HTTP ${r.status} ${(await r.text()).slice(0, 150)}` };
  return r.json();
}
const mask = (t) => (t ? `${t.slice(0, 4)}...${t.slice(-2)} (len ${t.length})` : t);
const short = (v, n = 160) => {
  const s = typeof v === "string" ? v : JSON.stringify(v);
  return s && s.length > n ? s.slice(0, n) + "..." : s;
};

console.log("=== A. BUSINESS ===");
const bid = env.BUSINESS_ID;
console.log("BUSINESS_ID set:", !!bid);
console.log(JSON.stringify(await get(`businesses?id=eq.${bid}&select=id,name,business_type,is_active,timezone`)));

console.log("\n=== B. QR TOKENS ===");
const tokens = await get("table_qr_tokens?select=token,business_id,table_id,is_active,created_at");
if (tokens.error) { console.log(tokens.error); process.exit(0); }
for (const t of tokens) {
  console.log({ token: mask(t.token), table_id: t.table_id, is_active: t.is_active,
    matches_BUSINESS_ID: t.business_id === bid, created_at: t.created_at });
}
const ids = tokens.map((t) => t.table_id).filter(Boolean);

console.log("\n=== C. THOSE TABLES ===");
if (ids.length) {
  console.log(JSON.stringify(await get(
    `restaurant_tables?id=in.(${ids.join(",")})&select=id,table_number,is_active,is_occupied,room_id`), null, 1));
}

console.log("\n=== D. SESSIONS ON THOSE TABLES (latest 5 each) ===");
for (const id of ids) {
  const s = await get(`samgyup_sessions?table_id=eq.${id}&select=id,status,started_at,ended_at,order_id&order=started_at.desc&limit=5`);
  console.log("table", id, "->", JSON.stringify(s));
}

console.log("\n=== E. SESSION STATUS VALUES SEEN ===");
const ss = await get("samgyup_sessions?select=status&limit=1000");
if (!ss.error) {
  const c = {};
  for (const r of ss) c[r.status] = (c[r.status] || 0) + 1;
  console.log(JSON.stringify(c));
}

console.log("\n=== F. EXISTING REFILL REQUESTS (all 6) ===");
const rr = await get("refill_requests?select=id,table_id,session_id,status,reject_reason,result,claimed_by,created_at,processed_at,items&order=created_at.desc&limit=10");
if (rr.error) console.log(rr.error);
else for (const r of rr) {
  console.log({ created_at: r.created_at, status: r.status, claimed_by: r.claimed_by,
    processed_at: r.processed_at, reject_reason: r.reject_reason,
    items: short(r.items), result: short(r.result) });
}

// Creates a QR token for every active table that doesn't have one, then writes
// printable QR codes to ./out (PNG per table + a printable sheet).
//
//   npm run qr                      -> add tokens for tables without one, write all QR files
//   npm run qr -- --reissue 5,6     -> replace the QR for tables 5 and 6 (old codes stop working)
//
// Run it locally with .env.local filled in. The ./out folder holds live tokens: keep it out of git.

import { createClient } from "@supabase/supabase-js";
import QRCode from "qrcode";
import { mkdir, writeFile } from "node:fs/promises";
const tableLabel = (n) => { const s = String(n ?? "").trim(); return /^\d+$/.test(s) ? `Table ${s}` : s || "Table"; };

const { SUPABASE_URL, SUPABASE_SERVICE_KEY, SITE_URL, BUSINESS_ID } = process.env;
if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY || !SITE_URL) {
  console.error("Missing SUPABASE_URL, SUPABASE_SERVICE_KEY or SITE_URL. Fill in .env.local first.");
  process.exit(1);
}
const site = SITE_URL.replace(/\/+$/, "");
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, { auth: { persistSession: false } });

function fail(msg, error) {
  console.error(msg + (error ? `: ${error.message}` : ""));
  process.exit(1);
}

const args = process.argv.slice(2);
const reissueAt = args.indexOf("--reissue");
let reissue = [];
if (reissueAt >= 0) {
  reissue = (args[reissueAt + 1] ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (reissue.length === 0) fail("--reissue needs table numbers, for example: --reissue 5,6");
}

// Which business?
let businessId = (BUSINESS_ID ?? "").trim();
if (!businessId) {
  const { data, error } = await supabase.from("businesses").select("id");
  if (error) fail("Could not read businesses", error);
  if (!data || data.length !== 1) {
    fail(`Found ${data?.length ?? 0} businesses. Set BUSINESS_ID in .env.local to choose one.`);
  }
  businessId = data[0].id;
}

// Active tables and their active tokens.
const { data: tables, error: tablesErr } = await supabase
  .from("restaurant_tables")
  .select("id, table_number")
  .eq("business_id", businessId)
  .eq("is_active", true);
if (tablesErr) fail("Could not read tables", tablesErr);
if (!tables || tables.length === 0) fail("No active tables found for this business.");

async function loadTokens() {
  const { data, error } = await supabase
    .from("table_qr_tokens")
    .select("token, table_id")
    .eq("business_id", businessId)
    .eq("is_active", true);
  if (error) fail("Could not read tokens", error);
  return new Map(data.map((t) => [t.table_id, t.token]));
}

if (reissue.length > 0) {
  const byNumber = new Map(tables.map((t) => [String(t.table_number), t.id]));
  const ids = [];
  for (const n of reissue) {
    const id = byNumber.get(n);
    if (!id) console.warn(`Table "${n}" not found, skipping.`);
    else ids.push(id);
  }
  if (ids.length > 0) {
    const { error } = await supabase
      .from("table_qr_tokens")
      .update({ is_active: false })
      .in("table_id", ids)
      .eq("is_active", true);
    if (error) fail("Could not deactivate old tokens", error);
    console.log(`Deactivated old QR codes for ${ids.length} table(s).`);
  }
}

let tokens = await loadTokens();
const missing = tables.filter((t) => !tokens.has(t.id));
if (missing.length > 0) {
  const { error } = await supabase
    .from("table_qr_tokens")
    .insert(missing.map((t) => ({ business_id: businessId, table_id: t.id })));
  if (error) fail("Could not create tokens", error);
  console.log(`Created ${missing.length} new token(s).`);
  tokens = await loadTokens();
}

// Write the QR files.
tables.sort((a, b) => String(a.table_number).localeCompare(String(b.table_number), undefined, { numeric: true }));
await mkdir("out/qr", { recursive: true });

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const safeName = (s) => String(s).replace(/[^a-zA-Z0-9_-]+/g, "_");

const cards = [];
const links = [];
for (const t of tables) {
  const token = tokens.get(t.id);
  if (!token) continue;
  const url = `${site}/r/${token}`;
  links.push(`${tableLabel(t.table_number)}\t${url}`);
  await QRCode.toFile(`out/qr/table-${safeName(t.table_number)}.png`, url, {
    errorCorrectionLevel: "M",
    width: 800,
    margin: 2,
  });
  const dataUrl = await QRCode.toDataURL(url, { errorCorrectionLevel: "M", width: 600, margin: 2 });
  cards.push(`<section class="card"><h2>${tableLabel(esc(t.table_number))}</h2><img src="${dataUrl}" alt="QR code for table ${esc(t.table_number)}"><p>Scan to order a refill</p></section>`);
}

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Table QR codes</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 16px; }
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .card { border: 1px dashed #999; border-radius: 8px; padding: 12px; text-align: center; break-inside: avoid; }
  .card h2 { margin: 0 0 6px; font-size: 20px; }
  .card img { width: 100%; max-width: 220px; }
  .card p { margin: 6px 0 0; font-size: 14px; color: #444; }
  @media print { body { margin: 0; } }
</style></head>
<body><div class="grid">${cards.join("\n")}</div></body></html>`;
await writeFile("out/qr-sheet.html", html);
await writeFile("out/links.txt", links.join("\n") + "\n");

console.log(`Wrote ${cards.length} QR code(s):`);
console.log("  out/qr/        one PNG per table");
console.log("  out/qr-sheet.html   open in a browser and print");
console.log("  out/links.txt       each table's link, for testing without scanning");
console.log("Keep ./out private. Each code is a live key to that table's refill page.");

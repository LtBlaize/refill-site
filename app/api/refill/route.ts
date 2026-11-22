import { NextResponse } from "next/server";
import { db } from "@/lib/supabase";
import { getContext } from "@/lib/refill";

export const dynamic = "force-dynamic";

const MAX_ITEMS = 8; // distinct items per request
const MAX_QTY = 3; // per item per request
const COOLDOWN_SECONDS = 60; // at most 1 request per table in this window
const MAX_OPEN = 2; // pending or processing requests allowed at once
const OPEN_WINDOW_MINUTES = 10; // ignore older stuck requests when counting "open"
const ID_RE = /^[A-Za-z0-9_-]{8,64}$/;

function json(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let body: any;
  try {
    body = await req.json();
  } catch {
    return json({ error: "bad_request" }, 400);
  }

  const { token, client_request_id: clientRequestId, items } = body ?? {};
  if (
    typeof token !== "string" ||
    typeof clientRequestId !== "string" ||
    !ID_RE.test(clientRequestId) ||
    !Array.isArray(items)
  ) {
    return json({ error: "bad_request" }, 400);
  }

  let ctx;
  try {
    ctx = await getContext(token);
  } catch (e) {
    console.error("refill: context lookup failed", e);
    return json({ error: "server_error" }, 500);
  }
  if (ctx.kind === "invalid") return json({ error: "invalid" }, 404);
  if (ctx.kind === "closed") return json({ error: "closed" }, 409);

  // Validate items against the allowed set for this table's open session.
  if (items.length < 1 || items.length > MAX_ITEMS) return json({ error: "bad_items" }, 400);
  const allowed = new Set(ctx.items.map((i) => i.product_id));
  const seen = new Set<string>();
  const clean: { product_id: string; qty: number }[] = [];
  for (const it of items) {
    const productId = it?.product_id;
    const qty = it?.qty;
    if (
      typeof productId !== "string" ||
      !allowed.has(productId) ||
      seen.has(productId) ||
      !Number.isInteger(qty) ||
      qty < 1 ||
      qty > MAX_QTY
    ) {
      return json({ error: "bad_items" }, 400);
    }
    seen.add(productId);
    clean.push({ product_id: productId, qty });
  }

  const supabase = db();

  // A retry or double tap of the same press returns the request that already exists.
  const findExisting = async () => {
    const { data } = await supabase
      .from("refill_requests")
      .select("id, status")
      .eq("session_id", ctx.sessionId)
      .eq("client_request_id", clientRequestId)
      .maybeSingle();
    return data;
  };
  const existing = await findExisting();
  if (existing) return json({ id: existing.id, status: existing.status });

  // Rate limits, per table session.
  const since = new Date(Date.now() - COOLDOWN_SECONDS * 1000).toISOString();
  const openSince = new Date(Date.now() - OPEN_WINDOW_MINUTES * 60 * 1000).toISOString();

  const [recent, open] = await Promise.all([
    supabase
      .from("refill_requests")
      .select("id", { count: "exact", head: true })
      .eq("session_id", ctx.sessionId)
      .gte("created_at", since),
    supabase
      .from("refill_requests")
      .select("id", { count: "exact", head: true })
      .eq("session_id", ctx.sessionId)
      .in("status", ["pending", "processing"])
      .gte("created_at", openSince),
  ]);
  if (recent.error || open.error) {
    console.error("refill: rate limit lookup failed", recent.error ?? open.error);
    return json({ error: "server_error" }, 500);
  }
  if ((recent.count ?? 0) >= 1 || (open.count ?? 0) >= MAX_OPEN) {
    return json({ error: "slow_down" }, 429);
  }

  const { data: inserted, error: insertErr } = await supabase
    .from("refill_requests")
    .insert({
      business_id: ctx.businessId,
      session_id: ctx.sessionId,
      table_id: ctx.tableId,
      items: clean,
      client_request_id: clientRequestId,
    })
    .select("id, status")
    .single();

  if (insertErr) {
    // Unique violation: a parallel tap of the same press won the race.
    if (insertErr.code === "23505") {
      const again = await findExisting();
      if (again) return json({ id: again.id, status: again.status });
    }
    console.error("refill: insert failed", insertErr);
    return json({ error: "server_error" }, 500);
  }

  return json({ id: inserted.id, status: inserted.status });
}

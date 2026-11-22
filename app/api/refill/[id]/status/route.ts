import { NextResponse } from "next/server";
import { db } from "@/lib/supabase";
import { tokenTable, UUID_RE } from "@/lib/refill";

export const dynamic = "force-dynamic";

// The guest only ever learns one of: waiting, sent, sent_partial, ask_server.
// No counts, no item detail, no remaining allowance.
function json(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const token = new URL(req.url).searchParams.get("token") ?? "";
  if (!UUID_RE.test(id)) return json({ error: "not_found" }, 404);

  let table;
  try {
    table = await tokenTable(token);
  } catch (e) {
    console.error("refill status: token lookup failed", e);
    return json({ error: "server_error" }, 500);
  }
  if (!table) return json({ error: "not_found" }, 404);

  // The request must belong to the table the token belongs to.
  const { data, error } = await db()
    .from("refill_requests")
    .select("status, result")
    .eq("id", id)
    .eq("table_id", table.tableId)
    .maybeSingle();
  if (error) {
    console.error("refill status: lookup failed", error);
    return json({ error: "server_error" }, 500);
  }
  if (!data) return json({ error: "not_found" }, 404);

  let state: "waiting" | "sent" | "sent_partial" | "ask_server";
  if (data.status === "pending" || data.status === "processing") {
    state = "waiting";
  } else if (data.status === "sent") {
    const partial =
      Array.isArray(data.result) &&
      data.result.some((r: { rejected?: number } | null) => (r?.rejected ?? 0) > 0);
    state = partial ? "sent_partial" : "sent";
  } else {
    state = "ask_server"; // rejected or cancelled
  }

  return json({ state });
}

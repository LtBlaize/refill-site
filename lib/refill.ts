import { db } from "./supabase";

export const TOKEN_RE = /^[a-f0-9]{64}$/;
export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type RefillItem = {
  product_id: string;
  name: string;
  image_url: string | null;
};

export type TableInfo = {
  businessId: string;
  tableId: string;
  tableNumber: string;
};

export type Context =
  | { kind: "invalid" }
  | { kind: "closed"; tableNumber: string }
  | {
      kind: "open";
      businessId: string;
      tableId: string;
      tableNumber: string;
      sessionId: string;
      items: RefillItem[];
    };

// Resolve a QR token to its table. Returns null for anything unknown or inactive.
export async function tokenTable(token: string): Promise<TableInfo | null> {
  if (!TOKEN_RE.test(token)) return null;
  const supabase = db();

  const { data: tok, error: tokErr } = await supabase
    .from("table_qr_tokens")
    .select("business_id, table_id")
    .eq("token", token)
    .eq("is_active", true)
    .maybeSingle();
  if (tokErr) throw new Error(`token lookup failed: ${tokErr.message}`);
  if (!tok) return null;

  const { data: table, error: tableErr } = await supabase
    .from("restaurant_tables")
    .select("table_number, is_active")
    .eq("id", tok.table_id)
    .maybeSingle();
  if (tableErr) throw new Error(`table lookup failed: ${tableErr.message}`);
  if (!table || table.is_active === false) return null;

  return {
    businessId: tok.business_id as string,
    tableId: tok.table_id as string,
    tableNumber: String(table.table_number),
  };
}

// Token -> table -> open session -> refill items allowed for that session's packages.
export async function getContext(token: string): Promise<Context> {
  const t = await tokenTable(token);
  if (!t) return { kind: "invalid" };

  const supabase = db();

  const { data: session, error: sessErr } = await supabase
    .from("samgyup_sessions")
    .select("id")
    .eq("business_id", t.businessId)
    .eq("table_id", t.tableId)
    .eq("status", "open")
    .is("ended_at", null)
    .order("started_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (sessErr) throw new Error(`session lookup failed: ${sessErr.message}`);
  if (!session) return { kind: "closed", tableNumber: t.tableNumber };

  const open = {
    kind: "open" as const,
    businessId: t.businessId,
    tableId: t.tableId,
    tableNumber: t.tableNumber,
    sessionId: session.id as string,
  };

  const { data: guests, error: guestErr } = await supabase
    .from("samgyup_guest_packages")
    .select("package_id")
    .eq("session_id", session.id)
    .eq("is_active", true);
  if (guestErr) throw new Error(`guest packages lookup failed: ${guestErr.message}`);

  const packageIds = [...new Set((guests ?? []).map((g) => g.package_id as string))];
  if (packageIds.length === 0) return { ...open, items: [] };

  const { data: pitems, error: pitemErr } = await supabase
    .from("samgyup_package_items")
    .select("product_id")
    .in("package_id", packageIds)
    .eq("is_active", true);
  if (pitemErr) throw new Error(`package items lookup failed: ${pitemErr.message}`);

  const productIds = [
    ...new Set((pitems ?? []).map((i) => i.product_id as string | null).filter((id): id is string => !!id)),
  ];
  if (productIds.length === 0) return { ...open, items: [] };

  const { data: products, error: prodErr } = await supabase
    .from("products")
    .select("id, name, image_url")
    .in("id", productIds)
    .eq("is_active", true)
    .eq("is_available", true);
  if (prodErr) throw new Error(`products lookup failed: ${prodErr.message}`);

  const items: RefillItem[] = (products ?? [])
    .map((p) => ({
      product_id: p.id as string,
      name: String(p.name),
      image_url: (p.image_url as string | null) ?? null,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return { ...open, items };
}

// Server only: uses the service key. Never import this from a client component.
import { createClient } from "@supabase/supabase-js";

export type Promo = {
  id: string;
  title: string;
  description: string;
  badge: string;
  starts_on: string | null;
  ends_on: string | null;
};

export async function getLivePromos(): Promise<Promo[]> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  const businessId = process.env.BUSINESS_ID;
  if (!url || !key || !businessId) return [];

  const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await supabase
    .from("crm_promos")
    .select("id, title, description, badge, starts_on, ends_on")
    .eq("business_id", businessId)
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(20);
  // If promos cannot be read, show none rather than an out-of-date offer.
  if (error) {
    console.error("promos lookup failed", error.code);
    return [];
  }

  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Manila" }).format(new Date());
  return ((data ?? []) as Promo[])
    .filter((p) => (!p.starts_on || p.starts_on <= today) && (!p.ends_on || p.ends_on >= today))
    .slice(0, 3);
}
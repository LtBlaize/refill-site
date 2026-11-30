import { PESO, TIERS } from "./site-data";
import type { TierPrice } from "./tier-data";

export type ReservationInput = {
  name: string;
  date: string; // yyyy-mm-dd
  time: string;
  pax: string;
  tier: string;
};

export type ReservationRequest = ReservationInput & { message: string };

export type FormDefaults = { tier: string; pax: string };

const SHORT: Record<number, string> = { 199: "Value", 299: "Sulit", 399: "Ultimate" };

export const PROMO_VALUE = "Barkada 4+1 Promo";

export const TIER_CHOICES = TIERS.map((t) => ({
  value: `${t.name} (${PESO}${t.price})`,
  short: `${PESO}${t.price} ${SHORT[t.price]}`,
  long: `${t.name} (${PESO}${t.price} / head)`,
}));

export const PAX_OPTIONS = [
  { value: "2 Pax", long: "2 Pax (Couple Grill)" },
  { value: "4 Pax", long: "4 Pax (Standard Table)" },
  { value: "6 Pax", long: "6 Pax (Barkada Table)" },
  { value: "8 Pax", long: "8 Pax (Long Table)" },
  { value: "10+ Pax", long: "10+ Pax (Family Feast)" },
];

export const TIME_SLOTS = [
  { value: "11:30 AM", long: "11:30 AM (Lunch)" },
  { value: "1:00 PM", long: "1:00 PM (Afternoon)" },
  { value: "5:30 PM", long: "5:30 PM (Early Dinner)" },
  { value: "7:00 PM", long: "7:00 PM (Prime Dinner)" },
  { value: "8:30 PM", long: "8:30 PM (Late Grill)" },
];

export function tierValue(price: TierPrice): string {
  const t = TIERS.find((x) => x.price === price) ?? TIERS[1];
  return `${t.name} (${PESO}${t.price})`;
}

export function paxValue(n: number): string {
  if (n <= 2) return "2 Pax";
  if (n <= 4) return "4 Pax";
  if (n <= 6) return "6 Pax";
  if (n <= 8) return "8 Pax";
  return "10+ Pax";
}

export const DEFAULT_FORM: FormDefaults = { tier: tierValue(299), pax: "4 Pax" };

// Local calendar date (not UTC), so mornings in PH don't show yesterday.
export function todayISO(): string {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export function formatDate(iso: string): string {
  if (!iso) return "Today";
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-PH", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function buildMessage(i: ReservationInput): string {
  return [
    "Hi Samgyupbob! I'd like to reserve a table:",
    "",
    `Name: ${i.name}`,
    `Date: ${formatDate(i.date)}`,
    `Time: ${i.time}`,
    `Party: ${i.pax}`,
    `Tier: ${i.tier}`,
    "",
    "Please confirm availability. Thank you!",
  ].join("\n");
}

export function buildRequest(input: ReservationInput): ReservationRequest {
  return { ...input, message: buildMessage(input) };
}

import { PESO, TIERS } from "./site-data";
import type { TierPrice } from "./tier-data";

export type ReservationInput = {
  name: string;
  date: string; // yyyy-mm-dd
  time: string;
  adults: number;
  kids: number;
  tier: string;
  notes: string;
};

export type ReservationRequest = ReservationInput & { message: string };

export type FormDefaults = { tier: string; adults: number; kids: number };

export const PROMO_VALUE = "50% Off Promo (First 50)";

export const TIER_CHOICES = TIERS.map((t) => ({
  value: `${t.name} (${PESO}${t.price})`,
  short: `${PESO}${t.price} ${t.name}`,
  long: `${t.name} (${PESO}${t.price} / head)`,
}));

export const TIME_SLOTS = [
  { value: "4:00 PM", long: "4:00 PM (Opening)" },
  { value: "5:30 PM", long: "5:30 PM (Early Dinner)" },
  { value: "7:00 PM", long: "7:00 PM (Prime Dinner)" },
  { value: "8:30 PM", long: "8:30 PM (Late Grill)" },
  { value: "10:00 PM", long: "10:00 PM (Night Grill)" },
];

export function tierValue(price: TierPrice): string {
  const t = TIERS.find((x) => x.price === price) ?? TIERS[1];
  return `${t.name} (${PESO}${t.price})`;
}

export const DEFAULT_FORM: FormDefaults = { tier: tierValue(299), adults: 4, kids: 0 };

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
  const lines = [
    "Hi Samgyupbob! I'd like to reserve a table:",
    "",
    `Name: ${i.name}`,
    `Date: ${formatDate(i.date)}`,
    `Time: ${i.time}`,
    `Menu: ${i.tier}`,
    `Adults: ${i.adults}`,
    `Kids (4ft & below): ${i.kids}`,
    `Total guests: ${i.adults + i.kids}`,
  ];
  if (i.notes.trim()) lines.push(`Notes: ${i.notes.trim()}`);
  lines.push("", "Please confirm availability. Thank you!");
  return lines.join("\n");
}

export function buildRequest(input: ReservationInput): ReservationRequest {
  return { ...input, message: buildMessage(input) };
}
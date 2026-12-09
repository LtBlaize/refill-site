import { ADDRESS_FULL, ADDRESS_SHORT, MAPS_URL, SITE } from "./site-data";
import { KID_DISCOUNT } from "./tier-data";
import { TIME_SLOTS } from "./reservation";
import { CONTACT } from "./contact";
import { mergeMenus, type CrmMenu, type Menu } from "./menus";

export type Business = {
  menus: Menu[];
  address: string;
  mapsUrl: string;
  hoursText: string;
  shortAddress: string;
  timeSlots: string[];
  kidDiscountPercent: number;
  opens: string;
  closes: string;
  temporarilyClosed: boolean;
  messengerLink: string | null;
  promo: string | null;
  startsAt: number | null;
};

type CrmResponse = {
  business?: {
    menus?: CrmMenu[];
    address: string;
    mapsUrl: string;
    openTime: string;
    shortAddress?: string | null;
    timeSlots?: string[] | null;
    kidDiscountPercent?: number | null;
    closeTime: string;
    temporarilyClosed: boolean;
    messengerLink: string;
    promo: string | null;
    startsAt: number | null;
  } | null;
};

const SLUG = "samgyupbob";

function fmt12(t: string): string {
  const [hh, mm] = t.split(":").map(Number);
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${h12}:${String(mm).padStart(2, "0")} ${hh < 12 ? "AM" : "PM"}`;
}

// Used when the CRM is unreachable or CRM_URL is not set, so the site never breaks.
const FALLBACK: Business = {
  address: ADDRESS_FULL,
  mapsUrl: MAPS_URL,
  hoursText: SITE.hours,
  shortAddress: ADDRESS_SHORT,
  timeSlots: TIME_SLOTS.map((s) => s.value),
  kidDiscountPercent: Math.round(KID_DISCOUNT * 100),
  opens: SITE.opens,
  closes: SITE.closes,
  temporarilyClosed: false,
  menus: mergeMenus(),
  messengerLink: CONTACT.messengerUsername ? `https://m.me/${CONTACT.messengerUsername}` : null,
  promo: null,
  startsAt: null,
};

// Server only. Cached for 60 seconds, so a CRM edit shows up within about a minute.
export async function getBusiness(): Promise<Business> {
  const base = process.env.CRM_URL;
  if (!base) return FALLBACK;
  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/api/site/${SLUG}`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return FALLBACK;
    const b = ((await res.json()) as CrmResponse).business;
    if (!b) return FALLBACK;
    return {
      address: b.address || FALLBACK.address,
      mapsUrl: b.mapsUrl || FALLBACK.mapsUrl,
      hoursText: `${fmt12(b.openTime)}\u2013${fmt12(b.closeTime)}`,
      opens: b.openTime,
      shortAddress: b.shortAddress || FALLBACK.shortAddress,
      timeSlots: b.timeSlots?.length ? b.timeSlots : FALLBACK.timeSlots,
      kidDiscountPercent: b.kidDiscountPercent ?? FALLBACK.kidDiscountPercent,
      closes: b.closeTime === "00:00" ? "24:00" : b.closeTime,
      temporarilyClosed: b.temporarilyClosed,
      menus: mergeMenus(b.menus),
      messengerLink: b.messengerLink || FALLBACK.messengerLink,
      promo: b.promo,
      startsAt: b.startsAt,
    };
  } catch {
    return FALLBACK;
  }
}

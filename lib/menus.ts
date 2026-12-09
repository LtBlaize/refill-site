import { PESO } from "./site-data";
import { TIER_CARDS, type TierCard } from "./tier-data";

// price is the fixed ID (photos, features). amount is what customers pay.
export type Menu = TierCard & { amount: number };
export type CrmMenu = { slot: number; name: string; price: number };

export function mergeMenus(crm?: CrmMenu[]): Menu[] {
  const list = (crm ?? []).flatMap((m) => {
    const card = TIER_CARDS[m.slot];
    return card ? [{ ...card, title: m.name, option: m.name, amount: m.price }] : [];
  });
  return list.length ? list : TIER_CARDS.map((c) => ({ ...c, amount: c.price }));
}

export const menuLabel = (m: Menu) => `${m.title} (${PESO}${m.amount})`;
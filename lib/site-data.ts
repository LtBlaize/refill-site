export const PESO = "\u20B1";

// TODO(phase 8): delete KO once Header, Footer, Hero and BookingDialogs stop importing it.
export const KO = {
  samgyupsal: "\uC0BC\uACB9\uC0B4",
  unlimitedPork: "\uBB34\uD55C\uB9AC\uD544 \uC0BC\uACB9\uC0B4",
} as const;

// Hours confirmed by owner 2026-11-30. Refill last-call time is UNVERIFIED:
// do not add or publish one until the owner confirms it.
export const SITE = {
  hours: "4:00 PM\u201312:00 AM",
  opens: "16:00",
  closes: "24:00",
  branch: "Brgy. Dila, Santa Rosa",
} as const;

// Owner promo: 50% off for the first 50 customers. Set to false when the 50 are gone.
// Scope of the discount (per head? all tiers? dine-in?) and dates are still unconfirmed.
export const PROMO_ACTIVE = true;

export const NAV = [
  { href: "#tiers", label: "Menu" },
  { href: "#banchan", label: "Side Dishes" },
  { href: "#loyalty", label: "Rewards" },
  { href: "#location", label: "Location" },
] as const;

export const TIERS = [
  { price: 199, name: "Pork" },
  { price: 299, name: "Pork and Chicken" },
  { price: 379, name: "Pork, Chicken and Beef" },
  { price: 499, name: "All Beef" },
] as const;

export const SIDE_DISHES = [
  "Tofu",
  "Pipino",
  "Kimchi",
  "Fishcake",
  "Potato Marble",
  "Corn",
  "Sweet Banana",
  "Atchara",
  "Japchae",
] as const;
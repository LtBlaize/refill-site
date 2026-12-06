export const PESO = "\u20B1";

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
export const PROMO_ACTIVE = false; // promos are now managed in the CRM

export const NAV = [
  { href: "#tiers", label: "Menu" },
  { href: "#estimator", label: "Estimator" },
  { href: "#side-dishes", label: "Side Dishes" },
  { href: "#loyalty", label: "Rewards" },
  { href: "#location", label: "Location" },
] as const;

export const TIERS = [
  { price: 199, name: "Pork" },
  { price: 299, name: "Pork and Chicken" },
  { price: 379, name: "Pork, Chicken and Beef" },
  { price: 499, name: "All Meat" },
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
export const ADDRESS_FULL = "364 National Highway 1, Brgy. Dila, Santa Rosa, Laguna";
export const ADDRESS_SHORT = "Brgy. Dila, Santa Rosa, Laguna";
export const MAPS_URL = "https://maps.google.com/?q=364+National+Highway+1+Brgy+Dila+Santa+Rosa+Laguna";
export const ADDRESS_STREET = "364 National Highway 1, Brgy. Dila";

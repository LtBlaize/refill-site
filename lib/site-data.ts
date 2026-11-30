export const PESO = "\u20B1";

export const KO = {
  samgyupsal: "\uC0BC\uACB9\uC0B4",
  unlimitedPork: "\uBB34\uD55C\uB9AC\uD544 \uC0BC\uACB9\uC0B4",
} as const;

export const SITE = {
  hours: "11AM\u201310PM",
  branch: "Brgy. Dila, Santa Rosa",
} as const;

export const NAV = [
  { href: "#tiers", label: "Menu & Tiers" },
  { href: "#banchan", label: "Banchan" },
  { href: "#loyalty", label: "Stamp Card" },
  { href: "#location", label: "Location" },
] as const;

export const TIERS = [
  { price: 199, name: "Value Pack" },
  { price: 299, name: "Sulit Pork & Chicken Set" },
  { price: 399, name: "Ultimate Beef & Pork Feast" },
] as const;

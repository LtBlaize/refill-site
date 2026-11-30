import { PESO } from "./site-data";

export type TierPrice = 199 | 299 | 399;

// p = text before bold, b = bold text, t = text after; plus = "+ includes" row
export type Feature = { p?: string; b?: string; t?: string; plus?: boolean };

export type TierCard = {
  price: TierPrice;
  tab: string;
  title: string;
  option: string;
  pill: string;
  badge?: string;
  blurb: string;
  cta: string;
  features: Feature[];
};

export const KID_DISCOUNT = 0.5;
export const MAX_ADULTS = 30;
export const MAX_KIDS = 20;

export const TIER_CARDS: TierCard[] = [
  {
    price: 199,
    tab: "Value Pack",
    title: "Value Pack",
    option: "Value Pack",
    pill: "Starter Favorite",
    blurb: "Pure classic Samgyupsal goodness for quick, budget-friendly cravings.",
    cta: "Select Value Pack",
    features: [
      { b: "Unlimited Plain Pork", t: " Samgyupsal" },
      { t: "Unlimited Steamed White Rice" },
      { t: "Fresh Crisp Lettuce Wraps" },
      { t: "Signature Ssamjang & Sesame Oil Dips" },
      { t: "Unlimited Classic Banchan Sides" },
    ],
  },
  {
    price: 299,
    tab: "Pork & Chicken",
    title: "Sulit Pork & Chicken",
    option: "Pork & Chicken",
    pill: "Barkada Choice",
    badge: "\u2605 Most Popular",
    blurb: "Bold Korean marinades plus bottomless ice-cold drinks included!",
    cta: `Select ${PESO}299 Set`,
    features: [
      { plus: true, t: `All Value Pack (${PESO}199) Inclusions` },
      { b: "Yangnyeom", t: " Sweet-Spicy Pork" },
      { b: "Garlic Soy", t: " Savory Pork" },
      { b: "Honey Butter", t: " Glazed Chicken" },
      { b: "Unlimited House Iced Tea" },
    ],
  },
  {
    price: 399,
    tab: "Beef & Pork",
    title: "Ultimate Beef & Pork",
    option: "Ultimate Beef & Pork",
    pill: "All-Out Feast",
    blurb: "Premium USDA Beef Belly, melted cheese, & hot Korean side bowls!",
    cta: `Select Ultimate ${PESO}399`,
    features: [
      { plus: true, t: `Everything in ${PESO}199 & ${PESO}299 Sets` },
      { b: "USDA Beef Belly", t: " (Woo Samgyup)" },
      { b: "Sweet Bulgogi Beef", t: " & Enoki Rolls" },
      { p: "Sizzling ", b: "Cheesy Corn", t: " Dip" },
      { p: "Fluffy ", b: "Steamed Egg Bowl", t: " (Gyeran-jjim)" },
    ],
  },
];

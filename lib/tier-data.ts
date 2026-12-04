export type TierPrice = 199 | 299 | 379 | 499;

export type TierCard = {
  price: TierPrice;
  tab: string;
  title: string;
  option: string;
  features: string[];
};

export const KID_DISCOUNT = 0.5;
export const MAX_ADULTS = 30;
export const MAX_KIDS = 20;

// Source: owner's printed menu poster (2026-11-30).
export const TIER_CARDS: TierCard[] = [
  {
    price: 199,
    tab: "Pork",
    title: "Pork",
    option: "Pork",
    features: ["Refill lettuce & rice", "Refill side dishes", "Cheese: 1 serving"],
  },
  {
    price: 299,
    tab: "Pork + Chicken",
    title: "Pork and Chicken",
    option: "Pork and Chicken",
    features: [
      "Refill lettuce & rice",
      "Refill side dishes",
      "Cheese: 1 serving",
      "Enoki mushroom: 1 serving",
    ],
  },
  {
    price: 379,
    tab: "Pork, Chicken + Beef",
    title: "Pork, Chicken and Beef",
    option: "Pork, Chicken and Beef",
    features: [
      "Refill lettuce & rice",
      "Refill side dishes",
      "Refill cheese",
      "Refill enoki mushroom",
    ],
  },
  {
    price: 499,
    tab: "All Meat",
    title: "All Meat",
    option: "All Meat",
    features: [
      "Refill lettuce & rice",
      "Refill side dishes",
      "Refill cheese",
      "Refill enoki mushroom",
    ],
  },
];
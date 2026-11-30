import type { ReactNode } from "react";
import { SIDE_DISHES } from "@/lib/site-data";

type Dish = (typeof SIDE_DISHES)[number];

// Descriptions are placeholder wording, not from the poster. Owner to confirm.
const TOFU = (
  <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" strokeWidth="1.5" strokeLinejoin="round">
    <rect x="3" y="16" width="12" height="12" rx="2" fill="#FFFDF9" stroke="#B5935F" />
    <rect x="17" y="16" width="12" height="12" rx="2" fill="#FFFDF9" stroke="#B5935F" />
    <rect x="10" y="4" width="12" height="12" rx="2" fill="#FFFDF9" stroke="#B5935F" />
  </svg>
);
const INFO: Record<Dish, { desc: string; icon: ReactNode; bg: string }> = {
  Tofu: { desc: "Soft, mild tofu to balance the grill.", icon: TOFU, bg: "bg-cream-dark" },
  Pipino: { desc: "Cool, crisp cucumber to cut the richness.", icon: "\uD83E\uDD52", bg: "bg-gold/25" },
  Kimchi: { desc: "Tangy, spicy fermented cabbage.", icon: "\uD83C\uDF36\uFE0F", bg: "bg-terracotta-soft" },
  Fishcake: { desc: "Savory sliced fish cake, great with rice.", icon: "\uD83C\uDF65", bg: "bg-cream-dark" },
  "Potato Marble": { desc: "Bite-sized potatoes, soft and savory.", icon: "\uD83E\uDD54", bg: "bg-gold/25" },
  Corn: { desc: "Sweet corn kernels, a kid-friendly favorite.", icon: "\uD83C\uDF3D", bg: "bg-gold/25" },
  "Sweet Banana": { desc: "Sweet banana for a dessert-style bite.", icon: "\uD83C\uDF4C", bg: "bg-gold/25" },
  Atchara: { desc: "Sweet-sour pickled papaya, a Filipino staple.", icon: "\uD83E\uDD57", bg: "bg-terracotta-soft" },
  Japchae: { desc: "Stir-fried glass noodles with vegetables.", icon: "\uD83C\uDF5C", bg: "bg-cream-dark" },
};

export default function SideDishes() {
  return (
    <section id="side-dishes" className="scroll-mt-20 space-y-4">
      <div className="flex items-end justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-terracotta-ink">
            Refillable with every menu
          </span>
          <h3 className="mt-0.5 font-display text-2xl font-extrabold text-charcoal">Side Dishes</h3>
        </div>
        <span className="hidden text-xs text-charcoal-muted sm:inline">Swipe to explore {"\u2192"}</span>
      </div>

      <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        {SIDE_DISHES.map((name) => {
          const d = INFO[name];
          return (
            <li
              key={name}
              className="flex min-w-[155px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-gold/35 bg-cream-light p-4 shadow-sm sm:min-w-[170px]"
            >
              <div
                aria-hidden="true"
                className={`mb-3 flex h-12 w-12 items-center justify-center rounded-2xl text-2xl ${d.bg}`}
              >
                {d.icon}
              </div>
              <div>
                <h4 className="font-display text-sm font-extrabold text-charcoal">{name}</h4>
                <p className="mt-0.5 text-[11px] leading-snug text-charcoal-muted">{d.desc}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
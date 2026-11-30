import { SIDE_DISHES } from "@/lib/site-data";

const TINTS = [
  "bg-terracotta-soft text-terracotta-ink",
  "bg-gold/25 text-charcoal",
  "bg-cream-dark text-charcoal",
];

export default function SideDishes() {
  return (
    <section id="side-dishes" className="scroll-mt-20 space-y-4">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-terracotta-ink">Refillable with every menu</span>
        <h3 className="mt-0.5 font-display text-2xl font-extrabold text-charcoal">Side Dishes</h3>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {SIDE_DISHES.map((name, i) => (
          <li
            key={name}
            className="flex items-center gap-3 rounded-2xl border border-gold/35 bg-cream-light p-3.5 shadow-sm"
          >
            <span
              aria-hidden="true"
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-base font-black ${TINTS[i % TINTS.length]}`}
            >
              {name.charAt(0)}
            </span>
            <span className="font-display text-sm font-extrabold text-charcoal">{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
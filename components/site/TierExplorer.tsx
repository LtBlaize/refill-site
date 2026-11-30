"use client";

import { useRef, type KeyboardEvent } from "react";
import BillEstimator from "./BillEstimator";
import BookButton from "./BookButton";
import { useBooking } from "./booking-context";
import Photo from "./Photo";
import type { PhotoKey } from "@/lib/photos";
import { PESO } from "@/lib/site-data";
import { TIER_CARDS, type TierPrice } from "@/lib/tier-data";

const slot = (p: TierPrice) => `menu-${p}` as PhotoKey;
const tagFor = (p: TierPrice) => (p >= 379 ? "Upgrades:" : "Restrictions:");

function PriceBadge({ price, className = "" }: { price: number; className?: string }) {
  return (
    <div className={`brush-edge flex flex-col items-center justify-center bg-charcoal py-3 pl-3 pr-6 text-cream-light ${className}`}>
      <span className="whitespace-nowrap leading-none">
        <span className="font-display text-2xl font-extrabold">{PESO}</span>
        <span className="font-chunky text-4xl sm:text-5xl">{price}</span>
      </span>
      <span className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-caramel-tint">per person</span>
    </div>
  );
}

function Features({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-2 space-y-1 text-sm text-charcoal-light">
      {items.map((f) => (
        <li key={f} className="flex gap-2">
          <span aria-hidden="true" className="font-bold text-caramel-dark">
            {"\u2713"}
          </span>
          <span>{f}</span>
        </li>
      ))}
    </ul>
  );
}

export default function TierExplorer() {
  const { selectedTier: tier, setSelectedTier: setTier } = useBooking();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const order = TIER_CARDS.map((c) => c.price);
  const active = TIER_CARDS.find((c) => c.price === tier) ?? TIER_CARDS[0];

  function onTabKey(e: KeyboardEvent<HTMLDivElement>) {
    const i = order.indexOf(tier);
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % order.length;
    else if (e.key === "ArrowLeft") n = (i - 1 + order.length) % order.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = order.length - 1;
    else return;
    e.preventDefault();
    setTier(order[n]);
    tabRefs.current[n]?.focus();
  }

  return (
    <section id="tiers" className="scroll-mt-20">
      <div className="corner-brackets relative mb-6 flex items-end justify-between px-4 py-3">
        <div>
          <span className="block font-brush text-2xl leading-none text-crimson sm:text-3xl">Eat all you can!</span>
          <h2 className="mt-0.5 font-display text-2xl font-extrabold text-charcoal sm:text-3xl">Choose Your Menu</h2>
        </div>
        <span className="text-xs font-semibold text-charcoal-muted">Per head</span>
      </div>

      {/* Mobile and tablet: compact tabs + one focused panel */}
      <div className="lg:hidden">
        <div
          role="tablist"
          aria-label="Menus"
          onKeyDown={onTabKey}
          className="hairline grid grid-cols-4 bg-cream-dark"
        >
          {TIER_CARDS.map((c, i) => {
            const on = c.price === tier;
            return (
              <button
                key={c.price}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${c.price}`}
                aria-selected={on}
                aria-controls="tier-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setTier(c.price)}
                className={`px-1 py-2.5 text-center transition-colors ${
                  on ? "bg-charcoal text-cream-light" : "text-charcoal-muted hover:text-charcoal"
                }`}
              >
                <span className="block font-chunky text-xl leading-none">
                  <span className="font-display text-sm font-extrabold">{PESO}</span>
                  {c.price}
                </span>
              </button>
            );
          })}
        </div>

        <div id="tier-panel" role="tabpanel" aria-labelledby={`tab-${active.price}`} className="mt-4 space-y-4">
          <Photo slot={slot(active.price)} sizes="100vw" className="w-full" ratio="4 / 3" />
          <div className="flex items-center gap-4">
            <PriceBadge price={active.price} className="shrink-0" />
            <div>
              <h3 className="font-display text-lg font-extrabold uppercase leading-tight text-charcoal">{active.title}</h3>
              <p className="mt-1 text-[11px] font-extrabold uppercase tracking-wider text-crimson">{tagFor(active.price)}</p>
            </div>
          </div>
          <Features items={active.features} />
          <BookButton tier={active.price} className="btn-primary w-full">
            Reserve this menu
          </BookButton>
        </div>
      </div>

      {/* Desktop: ledger + sticky spotlight */}
      <div className="hidden gap-10 lg:grid lg:grid-cols-12">
        <div className="col-span-7 border-t border-charcoal/15">
          {TIER_CARDS.map((c) => {
            const on = c.price === tier;
            return (
              <div
                key={c.price}
                onClick={() => setTier(c.price)}
                className={`grid cursor-pointer grid-cols-[7rem_10rem_1fr] items-center gap-5 border-b border-l-4 border-b-charcoal/15 py-5 pl-4 transition-colors ${
                  on ? "border-l-crimson bg-cream-light" : "border-l-transparent hover:bg-cream-light/60"
                }`}
              >
                <Photo slot={slot(c.price)} ratio="css" sizes="112px" className="skillet-frame aspect-square w-28" />
                <PriceBadge price={c.price} />
                <div>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={(e) => {
                      e.stopPropagation();
                      setTier(c.price);
                    }}
                    className="text-left"
                  >
                    <span className="block font-display text-lg font-extrabold uppercase leading-tight text-charcoal">
                      {c.title}
                    </span>
                  </button>
                  <p className="mt-1 text-[11px] font-extrabold uppercase tracking-wider text-crimson">{tagFor(c.price)}</p>
                  <Features items={c.features} />
                </div>
              </div>
            );
          })}
        </div>

        <aside className="col-span-5">
          <div className="sticky top-24 space-y-4">
            <Photo slot={slot(active.price)} sizes="40vw" className="w-full" ratio="4 / 3" />
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-crimson">{tagFor(active.price)}</p>
                <h3 className="font-display text-xl font-extrabold uppercase leading-tight text-charcoal">{active.title}</h3>
              </div>
              <PriceBadge price={active.price} className="shrink-0" />
            </div>
            <BookButton tier={active.price} className="btn-primary w-full">
              Reserve this menu
            </BookButton>
          </div>
        </aside>
      </div>

      <div id="estimator" className="mx-auto mt-10 max-w-4xl scroll-mt-20">
        <BillEstimator tier={tier} onTierChange={setTier} />
      </div>
    </section>
  );
}
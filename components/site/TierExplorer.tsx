"use client";

import { useRef, type KeyboardEvent } from "react";
import BillEstimator from "./BillEstimator";
import BookButton from "./BookButton";
import { useBooking } from "./booking-context";
import Photo from "./Photo";
import type { PhotoKey } from "@/lib/photos";
import { PESO } from "@/lib/site-data";
import type { TierPrice } from "@/lib/tier-data";
import { useCrm } from "./crm-context";

const slot = (p: TierPrice) => `menu-${p}` as PhotoKey;
const tagFor = (p: TierPrice) => (p >= 379 ? "Upgrades:" : "Restrictions:");

export default function TierExplorer() {
  const { selectedTier: tier, setSelectedTier: setTier } = useBooking();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { menus } = useCrm();
  const order = menus.map((c) => c.price);

  function onTabKey(e: KeyboardEvent<HTMLDivElement>) {
    const i = order.indexOf(tier);
    let n = i;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % order.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + order.length) % order.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = order.length - 1;
    else return;
    e.preventDefault();
    setTier(order[n]);
    tabRefs.current[n]?.focus();
  }

  return (
    <>
      <section id="tiers" className="surface-dark relative scroll-mt-20 overflow-hidden py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="block font-brush text-2xl leading-none text-orange sm:text-3xl">Eat all you can!</span>
              <h2 className="mt-2 font-display text-[clamp(2.6rem,7vw,5.5rem)] uppercase leading-[0.95] text-parchment">
                Choose Your Menu
              </h2>
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-caramel-tint/80">Per head</span>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Control rail: 2x2 on phones, a vertical list on desktop */}
            <div
              role="tablist"
              aria-label="Menus"
              onKeyDown={onTabKey}
              className="grid grid-cols-2 gap-3 lg:col-span-5 lg:grid-cols-1 lg:gap-0 lg:border-t lg:border-parchment/15"
            >
              {menus.map((c, i) => {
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
                    aria-controls={`tier-panel-${c.price}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setTier(c.price)}
                    className={`border border-parchment/15 border-l-4 px-4 py-4 text-left transition-colors lg:border-x-0 lg:border-t-0 lg:border-l-4 lg:py-5 ${
                      on
                        ? "border-l-orange bg-ember-raised"
                        : c.price >= 379
                          ? "border-l-crimson bg-ember-deep/60 hover:bg-ember-raised/70"
                          : "border-l-transparent hover:bg-ember-raised/70"
                    }`}
                  >
                    <span className={`block font-display leading-none ${on ? "text-orange" : "text-parchment"}`}>
                      <span className="mr-0.5 align-top text-xl sm:text-2xl">{PESO}</span>
                      <span className="text-4xl sm:text-5xl lg:text-6xl">{c.amount}</span>
                    </span>
                    <span className="mt-2 block text-[11px] font-extrabold uppercase leading-tight tracking-wider text-parchment/80 sm:text-xs">
                      {c.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Display stage: all four photos stay mounted and cross-fade */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] overflow-hidden border border-parchment/15 bg-ember-deep">
                {menus.map((c) => {
                  const on = c.price === tier;
                  return (
                    <div
                      key={c.price}
                      aria-hidden={!on}
                      className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-out ${
                        on ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
                      }`}
                    >
                      <Photo slot={slot(c.price)} ratio="css" sizes="(min-width: 1024px) 55vw, 100vw" className="h-full w-full" />
                    </div>
                  );
                })}
              </div>

              {menus.map((c) => (
                <div
                  key={c.price}
                  id={`tier-panel-${c.price}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${c.price}`}
                  hidden={c.price !== tier}
                  className="mt-6"
                >
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-orange">{tagFor(c.price)}</p>
                      <h3 className="mt-1 font-display text-3xl uppercase leading-none text-parchment sm:text-4xl">{c.title}</h3>
                    </div>
                    <p className="whitespace-nowrap leading-none text-orange">
                      <span className="font-display text-2xl">{PESO}</span>
                      <span className="font-display text-5xl sm:text-6xl">{c.amount}</span>
                      <span className="ml-2 text-[10px] font-semibold uppercase tracking-widest text-parchment/70">per person</span>
                    </p>
                  </div>
                  <ul className="mt-5 grid gap-2 text-sm text-parchment/85 sm:grid-cols-2">
                    {c.features.map((f) => (
                      <li key={f} className="flex gap-2">
                        <span aria-hidden="true" className="font-bold text-orange">
                          {"\u2713"}
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <BookButton tier={c.price} className="btn-primary mt-6 w-full sm:w-auto">
                    Reserve this menu
                  </BookButton>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div id="estimator" className="mx-auto max-w-4xl scroll-mt-20 px-4 py-14 sm:py-20">
        <BillEstimator tier={tier} onTierChange={setTier} />
      </div>
    </>
  );
}
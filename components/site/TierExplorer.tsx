"use client";

import { useState } from "react";
import { Caveat_Brush, Lilita_One } from "next/font/google";
import BillEstimator from "./BillEstimator";
import BookButton from "./BookButton";
import { PESO } from "@/lib/site-data";
import { TIER_CARDS, type TierPrice } from "@/lib/tier-data";

const brush = Caveat_Brush({ subsets: ["latin"], weight: "400" });
const chunky = Lilita_One({ subsets: ["latin"], weight: "400" });

export default function TierExplorer() {
  const [tier, setTier] = useState<TierPrice>(299);

  return (
    <section id="tiers" className="scroll-mt-20 space-y-5">
      <div className="corner-brackets relative flex items-end justify-between px-4 py-3">
        <div>
          <span className={`${brush.className} block text-2xl leading-none text-terracotta-ink sm:text-3xl`}>Eat all you can!</span>
          <h3 className="mt-0.5 font-display text-2xl font-extrabold text-charcoal sm:text-3xl">Choose Your Menu</h3>
        </div>
        <span className="rounded-full bg-cream-dark px-3 py-1 text-xs font-medium text-charcoal-muted">
          Per Head {"\u2022"} Net
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 rounded-2xl bg-cream-dark p-1.5 sm:grid-cols-4" role="tablist" aria-label="Menu tiers">
        {TIER_CARDS.map((c) => {
          const on = c.price === tier;
          return (
            <button
              key={c.price}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setTier(c.price)}
              className={`rounded-xl px-2 py-2.5 font-display text-xs font-bold transition-all sm:text-sm ${
                on ? "bg-cream-light text-charcoal shadow-sm" : "text-charcoal-muted hover:text-charcoal"
              }`}
            >
              <span className="block text-sm font-extrabold text-terracotta-ink sm:text-base">
                {PESO}
                {c.price}
              </span>
              {c.tab}
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {TIER_CARDS.map((c) => {
          const on = c.price === tier;
          return (
            <article
              key={c.price}
              onClick={() => setTier(c.price)}
              className={`flex cursor-pointer items-stretch overflow-hidden rounded-3xl border bg-cream-light shadow-card transition-all ${
                on ? "border-terracotta ring-2 ring-terracotta" : "border-gold/40"
              }`}
            >
              <div className="brush-edge flex w-32 shrink-0 flex-col items-center justify-center bg-charcoal py-5 pl-2 pr-5 text-center sm:w-40">
                <span className="font-display text-[10px] font-bold uppercase tracking-widest text-gold">
                  Eat All You Can
                </span>
                <span aria-hidden="true" className="my-1.5 h-1 w-10 rounded-full bg-gold-dark" />
                <span className="whitespace-nowrap font-display text-[2rem] font-extrabold leading-none tracking-tight text-cream-light sm:text-5xl"><span className="font-display font-extrabold">{PESO}</span><span className={`${chunky.className} font-normal`}>{c.price}</span></span>
                <span className="mt-1.5 text-[10px] font-semibold text-cream/60">/ person</span>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-3 p-4 sm:pl-5">
                <div>
                  <h4 className="inline-block rounded-md bg-gold px-2.5 py-1 font-display text-base font-extrabold uppercase leading-tight text-charcoal">
                    {c.title}
                  </h4>
                  <ul className="mt-3 space-y-1.5 text-sm text-charcoal-light">
                    {c.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-terracotta/10 text-xs font-bold text-terracotta-ink">
                          {"\u2713"}
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <BookButton
                  tier={c.price}
                  className="w-full rounded-xl bg-charcoal py-2.5 font-display text-sm font-bold text-cream-light transition-colors hover:bg-charcoal-light"
                >
                  Reserve this menu
                </BookButton>
              </div>
            </article>
          );
        })}
      </div>

      <BillEstimator tier={tier} onTierChange={setTier} />
    </section>
  );
}
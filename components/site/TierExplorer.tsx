"use client";

import { useState } from "react";
import BillEstimator from "./BillEstimator";
import BookButton from "./BookButton";
import { TIER_ICONS } from "./tier-icons";
import { PESO } from "@/lib/site-data";
import { TIER_CARDS, type TierPrice } from "@/lib/tier-data";

type Style = {
  card: string;
  title: string;
  pill: string;
  price: string;
  per: string;
  visual: string;
  blurb: string;
  list: string;
  check: string;
  plus: string;
  plusText: string;
  button: string;
};

const STYLES: Record<TierPrice, Style> = {
  199: {
    card: "border-gold/40 bg-cream-light",
    title: "text-charcoal",
    pill: "bg-cream text-charcoal-muted",
    price: "text-terracotta-ink",
    per: "text-charcoal-muted",
    visual: "border border-gold/25 bg-cream",
    blurb: "text-charcoal-light",
    list: "text-charcoal-light",
    check: "bg-terracotta/10 text-terracotta-ink",
    plus: "bg-gold/30 text-charcoal",
    plusText: "font-semibold text-charcoal",
    button: "bg-cream text-charcoal hover:bg-gold/30",
  },
  299: {
    card: "border-gold/40 bg-cream-light",
    title: "text-charcoal",
    pill: "bg-terracotta-soft text-terracotta-ink",
    price: "text-terracotta-ink",
    per: "text-charcoal-muted",
    visual: "border border-gold/25 bg-cream",
    blurb: "text-charcoal-light",
    list: "text-charcoal-light",
    check: "bg-terracotta/10 text-terracotta-ink",
    plus: "bg-gold/30 text-charcoal",
    plusText: "font-semibold text-charcoal",
    button: "bg-terracotta text-white shadow-sm hover:bg-terracotta-hover",
  },
  399: {
    card: "border-gold/40 bg-charcoal text-cream-light",
    title: "text-cream-light",
    pill: "bg-white/10 text-gold",
    price: "text-gold",
    per: "text-cream/60",
    visual: "border border-white/10 bg-white/10",
    blurb: "text-cream/85",
    list: "text-cream/90",
    check: "bg-terracotta text-white",
    plus: "bg-gold/25 text-gold",
    plusText: "font-semibold text-gold",
    button: "bg-gold font-extrabold text-charcoal hover:bg-gold-light",
  },
};

export default function TierExplorer() {
  const [tier, setTier] = useState<TierPrice>(299);

  return (
    <section id="tiers" className="scroll-mt-20 space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-terracotta-ink">Unlimited K-BBQ Sets</span>
          <h3 className="mt-0.5 font-display text-2xl font-extrabold text-charcoal sm:text-3xl">Choose Your Feast</h3>
        </div>
        <span className="rounded-full bg-cream-dark px-3 py-1 text-xs font-medium text-charcoal-muted">
          Per Head {"\u2022"} Net
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 rounded-2xl bg-cream-dark p-1.5" role="tablist" aria-label="Unlimited Menu Tiers">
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

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {TIER_CARDS.map((c) => {
          const s = STYLES[c.price];
          const on = c.price === tier;
          return (
            <article
              key={c.price}
              onClick={() => setTier(c.price)}
              className={`relative flex cursor-pointer flex-col justify-between rounded-3xl border p-5 shadow-card transition-all ${s.card} ${
                on ? "scale-[1.01] ring-2 ring-terracotta" : ""
              }`}
            >
              {c.badge && (
                <div className="absolute -top-3 right-5 rounded-full bg-terracotta px-3 py-1 font-display text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                  {c.badge}
                </div>
              )}

              <div>
                <div className="mb-3 flex items-start justify-between gap-2">
                  <div>
                    <span className={`mb-1 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${s.pill}`}>
                      {c.pill}
                    </span>
                    <h4 className={`font-display text-xl font-extrabold leading-tight ${s.title}`}>{c.title}</h4>
                  </div>
                  <div className="text-right">
                    <span className={`font-display text-2xl font-black ${s.price}`}>
                      {PESO}
                      {c.price}
                    </span>
                    <span className={`block text-[10px] font-semibold ${s.per}`}>/ person</span>
                  </div>
                </div>

                <div className={`mb-4 flex items-center gap-3 rounded-2xl p-3 ${s.visual}`}>
                  {TIER_ICONS[c.price]}
                  <p className={`text-xs font-medium leading-snug ${s.blurb}`}>{c.blurb}</p>
                </div>

                <ul className={`mb-5 space-y-2.5 text-sm ${s.list}`}>
                  {c.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2.5">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          f.plus ? s.plus : s.check
                        }`}
                      >
                        {f.plus ? "+" : "\u2713"}
                      </span>
                      <span className={f.plus ? s.plusText : undefined}>
                        {f.p}
                        {f.b && <strong>{f.b}</strong>}
                        {f.t}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <BookButton
                tier={c.price}
                className={`w-full rounded-xl py-3 font-display text-sm font-bold transition-colors ${s.button}`}
              >
                {c.cta}
              </BookButton>
            </article>
          );
        })}
      </div>

      <BillEstimator tier={tier} onTierChange={setTier} />
    </section>
  );
}

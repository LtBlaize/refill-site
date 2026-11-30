"use client";

import { useState } from "react";
import BookButton from "./BookButton";
import { PESO } from "@/lib/site-data";
import { KID_DISCOUNT, MAX_ADULTS, MAX_KIDS, TIER_CARDS, type TierPrice } from "@/lib/tier-data";

function Stepper({
  label,
  noun,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  noun: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <div>
      <p className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-charcoal-muted">{label}</p>
      <div className="flex items-center justify-between rounded-xl border border-gold/50 bg-cream p-1.5">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Decrease ${noun}`}
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-cream-light font-display text-lg font-black text-charcoal transition hover:bg-gold/30 active:scale-90 disabled:opacity-40"
        >
          {"\u2212"}
        </button>
        <span className="px-3 font-display text-base font-extrabold text-charcoal" aria-live="polite">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Increase ${noun}`}
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-charcoal font-display text-lg font-black text-white transition hover:bg-charcoal-light active:scale-90 disabled:opacity-40"
        >
          +
        </button>
      </div>
    </div>
  );
}

export default function BillEstimator({
  tier,
  onTierChange,
}: {
  tier: TierPrice;
  onTierChange: (t: TierPrice) => void;
}) {
  const [adults, setAdults] = useState(4);
  const [kids, setKids] = useState(0);

  const pax = adults + kids;
  const total = adults * tier + kids * Math.round(tier * KID_DISCOUNT);

  return (
    <div className="rounded-3xl border border-gold/50 bg-cream-light p-5 shadow-card sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-terracotta-soft text-terracotta-ink">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="4" y="2" width="16" height="20" rx="2" />
              <line x1="8" y1="6" x2="16" y2="6" />
              <line x1="8" y1="10" x2="10" y2="10" />
              <line x1="14" y1="10" x2="16" y2="10" />
              <line x1="8" y1="14" x2="10" y2="14" />
              <line x1="14" y1="14" x2="16" y2="14" />
              <line x1="8" y1="18" x2="16" y2="18" />
            </svg>
          </div>
          <div>
            <h4 className="font-display text-lg font-extrabold text-charcoal">Group Bill Estimator</h4>
            <p className="text-xs text-charcoal-muted">Split or compute your barkada/family total</p>
          </div>
        </div>
        <span className="hidden rounded-full bg-cream px-3 py-1 text-[11px] font-bold text-charcoal-muted sm:inline-block">
          Kids 4ft below: 50% OFF
        </span>
      </div>

      <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <label htmlFor="calc-tier" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-charcoal-muted">
            Select Unli Tier
          </label>
          <select
            id="calc-tier"
            value={tier}
            onChange={(e) => onTierChange(Number(e.target.value) as TierPrice)}
            className="w-full rounded-xl border border-gold/50 bg-cream px-3.5 py-3 text-sm font-bold text-charcoal focus:border-terracotta focus:outline-none"
          >
            {TIER_CARDS.map((c) => (
              <option key={c.price} value={c.price}>
                {`${c.option} \u2014 ${PESO}${c.price}`}
              </option>
            ))}
          </select>
        </div>

        <Stepper label="Adults (Regular)" noun="adults" value={adults} min={1} max={MAX_ADULTS} onChange={setAdults} />
        <Stepper label="Kids (50% Off)" noun="kids" value={kids} min={0} max={MAX_KIDS} onChange={setKids} />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gold/30 pt-4">
        <div>
          <span className="block text-xs font-semibold text-charcoal-muted">Estimated Group Total ({pax} Pax)</span>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-black text-terracotta-ink sm:text-3xl">
              {PESO}
              {total.toLocaleString("en-US")}
            </span>
            <span className="text-xs text-charcoal-muted">{"\u2022"} No hidden service charge</span>
          </div>
        </div>
        <BookButton
          tier={tier}
          pax={pax}
          className="rounded-xl bg-charcoal px-5 py-3 font-display text-xs font-bold text-cream-light transition-all hover:bg-charcoal-light active:scale-95 sm:text-sm"
        >
          Reserve for This Group {"\u2192"}
        </BookButton>
      </div>
    </div>
  );
}


"use client";

import { useState } from "react";
import BookButton from "./BookButton";
import { PESO } from "@/lib/site-data";
import { MAX_ADULTS, MAX_KIDS, type TierPrice } from "@/lib/tier-data";
import { useCrm } from "./crm-context";

const money = (n: number) => `${PESO}${n.toLocaleString("en-US")}`;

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
      <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-charcoal-muted">{label}</p>
      <div className="hairline flex h-11 items-center justify-between bg-cream">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Decrease ${noun}`}
          className="flex h-11 w-11 items-center justify-center font-display text-lg font-black text-charcoal transition hover:bg-cream-dark active:scale-90 disabled:opacity-40"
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
          className="flex h-11 w-11 items-center justify-center bg-charcoal font-display text-lg font-black text-cream-light transition hover:bg-charcoal-light active:scale-90 disabled:opacity-40"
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

  const { menus, kidDiscountPercent } = useCrm();
  const amount = menus.find((m) => m.price === tier)?.amount ?? tier;
  const pax = adults + kids;
  const kidPrice = Math.round((amount * (100 - kidDiscountPercent)) / 100);
  const total = adults * amount + kids * kidPrice;

  return (
    <div className="border-2 border-charcoal bg-cream-light p-5 shadow-soft sm:p-8">
      <h3 className="font-display text-3xl uppercase leading-none text-charcoal sm:text-4xl">Group Bill Estimator</h3>
      <p className="mt-2 text-xs text-charcoal-muted">Pick a menu and add your group to see the estimated total.</p>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-[1.6fr_1fr_1fr]">
        <div className="min-w-0">
          <label htmlFor="calc-tier" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-charcoal-muted">
            Select Menu
          </label>
          <select
            id="calc-tier"
            value={tier}
            onChange={(e) => onTierChange(Number(e.target.value) as TierPrice)}
            className="hairline block h-11 w-full min-w-0 bg-cream px-3.5 text-sm font-bold text-charcoal"
          >
            {menus.map((c) => (
              <option key={c.price} value={c.price}>
                {`${c.option} \u2014 ${PESO}${c.amount}`}
              </option>
            ))}
          </select>
        </div>

        <Stepper label="Adults (Regular Rate)" noun="adults" value={adults} min={1} max={MAX_ADULTS} onChange={setAdults} />
        <Stepper label={kidDiscountPercent > 0 ? `Kids 4ft & Below (${kidDiscountPercent}% Off)` : "Kids 4ft & Below"} noun="kids" value={kids} min={0} max={MAX_KIDS} onChange={setKids} />
      </div>

      <div className="hairline-t mt-5 flex flex-wrap items-end justify-between gap-4 pt-4">
        <div>
          <p className="text-xs font-semibold text-charcoal-muted">
            Estimated total ({pax} {pax === 1 ? "guest" : "guests"})
          </p>
          <p className="font-display text-4xl text-terracotta-ink sm:text-5xl" aria-live="polite">
            {money(total)}
          </p>
          <div className="mt-1 space-y-0.5 text-xs text-charcoal-muted">
            <p>
              {adults} {adults === 1 ? "Adult" : "Adults"} {"\u00D7"} {money(amount)} = {money(adults * amount)}
            </p>
            {kids > 0 && (
              <p>
                {kids} {kids === 1 ? "Kid" : "Kids"} {"\u00D7"} {money(kidPrice)} = {money(kids * kidPrice)}
              </p>
            )}
          </div>
        </div>
        <BookButton tier={tier} adults={adults} kids={kids} className="btn-primary w-full sm:w-auto">
          Reserve This Group {"\u2192"}
        </BookButton>
      </div>
    </div>
  );
}
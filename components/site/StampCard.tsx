"use client";

import { useState } from "react";

const TOTAL = 5;

export default function StampCard() {
  const [stamps, setStamps] = useState(2);
  const remaining = TOTAL - stamps;

  return (
    <div className="grill-pattern relative overflow-hidden rounded-3xl border border-gold/50 bg-cream-light p-5 shadow-card sm:p-6">
      <div className="rounded-2xl border border-gold/30 bg-cream-light/95 p-4 backdrop-blur-xs sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-terracotta">VIP Suki Rewards</span>
            <h3 className="font-display text-xl font-extrabold text-charcoal">Samgyupbob Stamp Card</h3>
            <p className="text-xs text-charcoal-muted">
              Tap stamps to preview! Collect <strong>5 visits</strong> for <strong>1 FREE Unli Meal</strong>.
            </p>
          </div>
          <span className="rounded-full border border-gold/40 bg-cream px-3 py-1.5 font-display text-xs font-bold text-charcoal">
            {stamps} / {TOTAL} Stamps
          </span>
        </div>

        <div className="my-4 grid grid-cols-5 gap-2.5 sm:gap-4">
          {Array.from({ length: TOTAL }, (_, k) => k + 1).map((i) => {
            const stamped = i <= stamps;
            const last = i === TOTAL;
            const look = stamped
              ? "animate-stamp border-terracotta bg-terracotta text-white shadow-sm"
              : last
                ? "border-dashed border-gold-dark bg-gold/20 text-charcoal hover:bg-gold/30"
                : "border-dashed border-gold/60 bg-cream text-charcoal-muted hover:border-terracotta";
            return (
              <button
                key={i}
                type="button"
                onClick={() => setStamps(i)}
                aria-label={`Set stamps to ${i}`}
                className={`flex aspect-square flex-col items-center justify-center rounded-2xl border-2 transition-all active:scale-90 ${look}`}
              >
                {stamped ? (
                  <>
                    <span className="font-kr text-sm font-black sm:text-base">{"\uC0BC\uACB9"}</span>
                    <span className="mt-0.5 text-[9px] font-bold uppercase tracking-wider">Visit {i}</span>
                  </>
                ) : last ? (
                  <>
                    <span className="text-base sm:text-lg">{"\uD83C\uDF81"}</span>
                    <span className="mt-0.5 text-[9px] font-extrabold uppercase text-terracotta">FREE!</span>
                  </>
                ) : (
                  <>
                    <span className="font-display text-sm font-bold">{i}</span>
                    <span className="text-[9px] opacity-70">Tap</span>
                  </>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-gold/25 pt-3 sm:flex-row sm:items-center">
          <p className="text-xs font-medium text-charcoal-light" aria-live="polite">
            {stamps === TOTAL ? (
              <>
                <strong className="text-terracotta">{"\uD83C\uDF89"} Congratulations!</strong> You unlocked 1 FREE
                Unlimited Meal or Drink Pitcher!
              </>
            ) : (
              `${remaining} more K-BBQ session${remaining > 1 ? "s" : ""} until your free unlimited feast!`
            )}
          </p>
          <button
            type="button"
            onClick={() => setStamps(0)}
            className="self-start text-xs font-bold text-terracotta hover:underline sm:self-auto"
          >
            Reset Demo Card
          </button>
        </div>
      </div>
    </div>
  );
}

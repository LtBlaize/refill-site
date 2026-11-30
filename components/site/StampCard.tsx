"use client";

import { useState } from "react";

const TOTAL = 12;
const REWARDS = [6, 12];

export default function StampCard() {
  const [stamps, setStamps] = useState(2);
  const nextReward = REWARDS.find((r) => r > stamps);
  const remaining = nextReward ? nextReward - stamps : 0;

  return (
    <div className="grill-pattern relative overflow-hidden rounded-3xl border border-gold/50 bg-cream-light p-5 shadow-card sm:p-6">
      <div className="rounded-2xl border border-gold/30 bg-cream-light/95 p-4 backdrop-blur-xs sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-terracotta-ink">Coming soon &middot; Preview</span>
            <h3 className="font-display text-xl font-extrabold text-charcoal">Samgyupbob Stamp Card</h3>
            <p className="text-xs text-charcoal-muted">
              Sample card only. Rewards are not live yet. Planned rewards at stamps 6 and 12. Tap the stamps to see how it could work.
            </p>
          </div>
          <span className="rounded-full border border-gold/40 bg-cream px-3 py-1.5 font-display text-xs font-bold text-charcoal">
            Preview &middot; {stamps} / {TOTAL}
          </span>
        </div>

        <div className="my-4 grid grid-cols-6 gap-2 sm:gap-3">
          {Array.from({ length: TOTAL }, (_, k) => k + 1).map((i) => {
            const stamped = i <= stamps;
            const reward = REWARDS.includes(i);
            const look = stamped
              ? "animate-stamp border-terracotta bg-terracotta text-white shadow-sm"
              : reward
                ? "border-dashed border-gold-dark bg-gold/20 text-charcoal hover:bg-gold/30"
                : "border-dashed border-gold/60 bg-cream text-charcoal-muted hover:border-terracotta";
            return (
              <button
                key={i}
                type="button"
                onClick={() => setStamps(i)}
                aria-pressed={stamped}
                className={`flex aspect-square flex-col items-center justify-center rounded-xl border-2 transition-all active:scale-90 sm:rounded-2xl ${look}`}
              >
                <span className="sr-only">
                  Stamp {i}
                  {reward ? ", reward" : ""}
                </span>
                {stamped ? (
                  <>
                    <span aria-hidden="true" className="text-sm font-black sm:text-base">{"\u2713"}</span>
                    {reward && (
                      <span aria-hidden="true" className="hidden text-[8px] font-bold uppercase sm:block">Reward</span>
                    )}
                  </>
                ) : reward ? (
                  <>
                    <span aria-hidden="true" className="text-sm sm:text-base">{"\uD83C\uDF81"}</span>
                    <span aria-hidden="true" className="hidden text-[8px] font-extrabold uppercase text-terracotta-ink sm:block">Reward</span>
                  </>
                ) : (
                  <span aria-hidden="true" className="font-display text-sm font-bold">{i}</span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-gold/25 pt-3 sm:flex-row sm:items-center">
          <p className="text-xs font-medium text-charcoal-light" aria-live="polite">
            {nextReward
              ? `${remaining} more stamp${remaining > 1 ? "s" : ""} to reach the next sample reward.`
              : "That is how the final reward would unlock. Ask our staff about rewards when we launch them."}
          </p>
          <button
            type="button"
            onClick={() => setStamps(0)}
            className="self-start text-xs font-bold text-terracotta-ink hover:underline sm:self-auto"
          >
            Reset preview
          </button>
        </div>
      </div>
    </div>
  );
}
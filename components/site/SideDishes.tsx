"use client";

import { useRef } from "react";
import Photo from "./Photo";
import type { PhotoKey } from "@/lib/photos";
import { SIDE_DISHES } from "@/lib/site-data";

type Dish = (typeof SIDE_DISHES)[number];

const SLOT: Record<Dish, PhotoKey> = {
  Tofu: "side-tofu",
  Pipino: "side-pipino",
  Kimchi: "side-kimchi",
  Fishcake: "side-fishcake",
  "Potato Marble": "side-potato-marble",
  Corn: "side-corn",
  "Sweet Banana": "side-sweet-banana",
  Atchara: "side-atchara",
  Japchae: "side-japchae",
};

// No descriptions are approved yet. Add a line here only once the owner confirms it.
const DESCRIPTIONS: Partial<Record<Dish, string>> = {};

const arrow =
  "hairline flex h-11 w-11 items-center justify-center font-display text-lg font-bold text-charcoal transition hover:bg-cream-dark active:scale-95";

export default function SideDishes() {
  const listRef = useRef<HTMLUListElement>(null);

  function scrollByPage(dir: 1 | -1) {
    const el = listRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <section id="side-dishes" className="scroll-mt-20">
      <div className="mb-5 flex items-end justify-between gap-4">
        <h2>
          <span className="brush-banner font-display text-sm font-extrabold sm:text-base">
            Side Dishes {"\u2022"} Refillable with every menu
          </span>
        </h2>
        <div className="flex gap-2 lg:hidden">
          <button type="button" onClick={() => scrollByPage(-1)} aria-label="Previous side dishes" className={arrow}>
            {"\u2190"}
          </button>
          <button type="button" onClick={() => scrollByPage(1)} aria-label="Next side dishes" className={arrow}>
            {"\u2192"}
          </button>
        </div>
      </div>

      <ul
        ref={listRef}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-x-6 lg:gap-y-8 lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {SIDE_DISHES.map((name, i) => (
          <li key={name} className="w-[68%] shrink-0 snap-start sm:w-[44%] lg:w-auto">
            <Photo
              slot={SLOT[name]}
              ratio="css"
              sizes="(min-width: 1024px) 30vw, 70vw"
              className="aspect-[4/3] w-full"
            />
            <div className="hairline-b mt-3 flex items-baseline gap-3 pb-3">
              <span aria-hidden="true" className="font-chunky text-lg text-crimson">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-base font-extrabold text-charcoal">{name}</h3>
                {DESCRIPTIONS[name] && <p className="mt-0.5 text-xs text-charcoal-muted">{DESCRIPTIONS[name]}</p>}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
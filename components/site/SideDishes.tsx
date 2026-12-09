"use client";

import { useRef, useState } from "react";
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

// Lines the track up with the centered 72rem content column on wide screens, full-bleed beyond it.
const PAD = "max(1rem, calc((100vw - 72rem) / 2 + 1rem))";

const arrow =
  "hairline flex h-11 w-11 items-center justify-center font-display text-lg font-bold text-charcoal transition hover:bg-charcoal hover:text-cream-light active:scale-95";

export default function SideDishes() {
  const listRef = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);

  function onScroll() {
    const el = listRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  }

  function scrollByPage(dir: 1 | -1) {
    const el = listRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <section id="side-dishes" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-4">
        <h2>
          <span className="brush-banner font-display text-base font-extrabold sm:text-xl">
            Side Dishes {"\u2022"} Refillable with every menu
          </span>
        </h2>
        <div className="flex gap-2">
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
        onScroll={onScroll}
        style={{ paddingInline: PAD, scrollPaddingInline: PAD }}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 sm:gap-5"
      >
        {SIDE_DISHES.map((name, i) => (
          <li key={name} className="group w-[62%] shrink-0 snap-start sm:w-[34%] lg:w-[22%]">
            <div className="relative aspect-[3/4] overflow-hidden">
              <div className="h-full w-full transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                <Photo slot={SLOT[name]} ratio="css" sizes="(min-width: 1024px) 22vw, 62vw" className="h-full w-full" />
              </div>
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ember/90 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <span aria-hidden="true" className="block font-display text-2xl leading-none text-orange">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1 font-display text-xl uppercase leading-tight text-parchment">{name}</h3>
                {DESCRIPTIONS[name] && <p className="mt-1 text-xs text-parchment/80">{DESCRIPTIONS[name]}</p>}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-6 max-w-6xl px-4" aria-hidden="true">
        <div className="h-0.5 bg-charcoal/15">
          <div className="h-full bg-orange transition-[width] duration-150" style={{ width: `${20 + progress * 80}%` }} />
        </div>
      </div>
    </section>
  );
}
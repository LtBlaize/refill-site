import BookButton from "./BookButton";
import Photo from "./Photo";
import Smoke from "./Smoke";
import { PESO, SIDE_DISHES } from "@/lib/site-data";
import { getBusiness } from "@/lib/crm";

const statValue = "font-display text-lg uppercase leading-none tracking-wide text-orange sm:text-4xl";
const statLabel = "mt-1.5 text-[11px] font-semibold uppercase tracking-wider text-parchment/75 sm:text-xs";

export default async function Hero() {
  const biz = await getBusiness();
  return (
    <section id="hero" className="surface-dark relative isolate flex min-h-[calc(100svh-4.75rem)] flex-col overflow-hidden">
      <div className="absolute inset-0 -z-20">
        <Photo slot="hero" ratio="css" priority sizes="100vw" className="h-full w-full" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(18_16_14/0.96)_0%,rgb(18_16_14/0.6)_45%,rgb(18_16_14/0.4)_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(18_16_14/0.8)_0%,transparent_70%)]" />
      <Smoke />

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-4 pb-24 pt-16 md:pb-12">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="inline-flex -rotate-2 items-center gap-2 border border-orange/70 bg-ember/60 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-parchment backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-orange" aria-hidden="true" />
            Unlimited Korean BBQ
          </span>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-caramel-tint/80">{biz.shortAddress}</p>
        </div>

        <h1 className="mt-5 font-display text-[clamp(3.2rem,8vw,7.5rem)] uppercase leading-[0.94] tracking-[0.005em] text-parchment">
          <span className="block">Your Grill.</span>
          <span className="block">Your Rules.</span>
          <span className="block text-orange">Unlimited Cravings.</span>
        </h1>

        <p className="mt-6 max-w-md text-sm leading-relaxed text-parchment/80 sm:text-base">
          Eat-all-you-can grilled pork, chicken and beef in Santa Rosa, Laguna. Lettuce, rice and side dishes are
          refillable with every menu.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a href="#tiers" className="btn-primary inline-flex w-full items-center justify-center sm:w-auto">
            See the {biz.menus.length} Menus
          </a>
          <BookButton className="btn-tertiary w-full sm:w-auto">Reserve via Messenger</BookButton>
        </div>

        <dl className="mt-10 grid grid-cols-3 divide-x divide-parchment/20 border-t border-parchment/20 pt-5 text-center">
          <div className="px-2">
            <dt className={statValue}>
              Starts at {PESO}
              {biz.startsAt ?? Math.min(...biz.menus.map((m) => m.amount))}
            </dt>
            <dd className={statLabel}>{biz.menus.reduce((a, b) => (b.amount < a.amount ? b : a)).title} menu</dd>
          </div>
          <div className="px-2">
            <dt className={statValue}>{biz.menus.length} Menus</dt>
            <dd className={statLabel}>{biz.menus[0].title} to {biz.menus[biz.menus.length - 1].title}</dd>
          </div>
          <div className="px-2">
            <dt className={statValue}>{SIDE_DISHES.length} Side Dishes</dt>
            <dd className={statLabel}>Refillable</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
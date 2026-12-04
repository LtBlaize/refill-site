import BookButton from "./BookButton";
import LatticeCorner from "./LatticeCorner";
import Logo from "./Logo";
import Photo from "./Photo";
import { ADDRESS_SHORT, PESO, SIDE_DISHES, TIERS } from "@/lib/site-data";

const statValue = "font-display text-base font-extrabold text-charcoal sm:text-xl";
const statLabel = "mt-0.5 text-[11px] text-charcoal-muted sm:text-xs";

export default function Hero() {
  return (
    <section id="hero" className="relative px-1 py-6 sm:py-8 lg:py-12">
      <LatticeCorner className="pointer-events-none absolute left-0 top-0 h-10 w-10 text-caramel sm:h-12 sm:w-12" />
      <LatticeCorner className="pointer-events-none absolute bottom-0 right-0 h-10 w-10 rotate-180 text-caramel sm:h-12 sm:w-12" />

      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">{ADDRESS_SHORT}</p>

          <div className="relative mt-3 h-20 sm:h-24">
            <Logo />
          </div>

          <h1 className="mt-4">
            <span className="brush-banner inline-block font-brush text-3xl sm:text-5xl">Eat All You Can!</span>
          </h1>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-charcoal-light sm:text-base">
            Eat-all-you-can grilled pork, chicken and beef in Santa Rosa, Laguna. Lettuce, rice and side dishes are
            refillable with every menu.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href="#tiers" className="btn-primary inline-flex w-full items-center justify-center sm:w-auto">
              See the {TIERS.length} Menus
            </a>
            <BookButton className="btn-tertiary w-full sm:w-auto">Reserve via Messenger</BookButton>
          </div>

          <dl className="hairline-t mt-8 grid grid-cols-3 gap-3 pt-5">
            <div>
              <dt className={statValue}>
                Starts at {PESO}
                {TIERS[0].price}
              </dt>
              <dd className={statLabel}>Pork menu</dd>
            </div>
            <div>
              <dt className={statValue}>{TIERS.length} Menus</dt>
              <dd className={statLabel}>Pork to All Meat</dd>
            </div>
            <div>
              <dt className={statValue}>{SIDE_DISHES.length} Side Dishes</dt>
              <dd className={statLabel}>Refillable</dd>
            </div>
          </dl>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5">
          <Photo slot="hero" ratio="css" priority sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3] w-full lg:aspect-[4/5]" />
        </div>
      </div>
    </section>
  );
}
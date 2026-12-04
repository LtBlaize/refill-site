import BookButton from "./BookButton";
import LatticeCorner from "./LatticeCorner";
import LoyaltyCard3D from "./LoyaltyCard3D";
import cardFront from "@/public/loyalty/card-front.png";
import cardBack from "@/public/loyalty/card-back.png";
import { PROMO_ACTIVE } from "@/lib/site-data";
import { PROMO_VALUE } from "@/lib/reservation";

export default function Loyalty() {
  return (
    <section id="loyalty" className="scroll-mt-20 space-y-12">
      {PROMO_ACTIVE && (
        <div className="relative overflow-hidden bg-charcoal px-6 py-7 text-cream-light sm:px-10 sm:py-8">
          <LatticeCorner className="pointer-events-none absolute left-1.5 top-1.5 h-10 w-10 text-caramel/70" />
          <LatticeCorner className="pointer-events-none absolute bottom-1.5 right-1.5 h-10 w-10 rotate-180 text-caramel/70" />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="inline-block bg-crimson px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-white">
                First 50 Customers
              </span>
              <h2 className="mt-2 font-display text-2xl font-black leading-tight sm:text-3xl">
                <span className="text-caramel">50% off</span> for the First 50 Customers
              </h2>
              <p className="mt-1 text-sm text-cream/80">Ask our staff for the promo details.</p>
            </div>
            <BookButton promo={PROMO_VALUE} className="btn-primary w-full shrink-0 sm:w-auto">
              Inquire via Messenger
            </BookButton>
          </div>
        </div>
      )}

      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <span className="font-brush text-2xl leading-none text-crimson sm:text-3xl">Rewards</span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-charcoal sm:text-3xl">12-Stamp Suki Card</h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-charcoal-light sm:text-base">
            A physical card issued at the restaurant: 100 cards, 12 stamps, with rewards at stamp 6 and stamp 12.
          </p>
          <p className="mt-3 max-w-md text-sm text-charcoal-muted">
            This is a preview of the in-store card, not an online stamp tracker. Reward details are confirmed at the restaurant.
          </p>
          <a href="https://fluxpoint-crm-three.vercel.app/join/samgyupbob" className="btn-primary mt-6 w-full sm:w-auto">
            Join and get a welcome voucher
          </a>
        </div>
        <LoyaltyCard3D front={cardFront} back={cardBack} />
      </div>
    </section>
  );
}
import Promos from "./Promos";
import LoyaltyCard3D from "./LoyaltyCard3D";
import cardFront from "@/public/loyalty/card-front.png";
import cardBack from "@/public/loyalty/card-back.png";

export default function Loyalty() {
  return (
    <section id="loyalty" className="scroll-mt-20 space-y-12">
      <Promos />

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
          <a href="https://crm.fluxpoint-os.com/join/samgyupbob" className="btn-primary mt-6 w-full sm:w-auto">
            Join and get a welcome voucher
          </a>
        </div>
        <LoyaltyCard3D front={cardFront} back={cardBack} />
      </div>
    </section>
  );
}
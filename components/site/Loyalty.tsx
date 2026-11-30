import BookButton from "./BookButton";
import StampCard from "./StampCard";
import { PESO } from "@/lib/site-data";

export default function Loyalty() {
  return (
    <section id="loyalty" className="scroll-mt-20 space-y-4">
      <div className="flex items-center justify-between gap-4 rounded-2xl bg-linear-to-r from-terracotta to-[#A83820] p-4 text-white shadow-sm sm:p-5">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-xl backdrop-blur-sm">
            {"\uD83D\uDD25"}
          </div>
          <div>
            <span className="rounded-full bg-gold px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-charcoal">
              Santa Rosa Promo
            </span>
            <h4 className="mt-1 font-display text-base font-extrabold leading-tight sm:text-lg">
              Barkada 4+1 Opening Treat!
            </h4>
            <p className="mt-0.5 text-xs text-white/90">
              Dine in a group of 5 on {PESO}299 or {PESO}399 tiers &amp; get 1 head 50% OFF!
            </p>
          </div>
        </div>
        <BookButton
          promo="Barkada 4+1 Promo"
          className="shrink-0 rounded-xl bg-cream-light px-3.5 py-2.5 font-display text-xs font-bold text-charcoal transition-colors hover:bg-gold-light"
        >
          Claim
        </BookButton>
      </div>

      <StampCard />
    </section>
  );
}

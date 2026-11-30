import BookButton from "./BookButton";
import { KO, PESO, SITE, TIERS } from "@/lib/site-data";

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden rounded-3xl bg-charcoal text-cream-light shadow-soft">
      <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-terracotta/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-gold/20 blur-2xl" />

      <svg className="pointer-events-none absolute bottom-0 right-0 h-48 w-48 opacity-20 sm:h-64 sm:w-64" viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <circle cx="135" cy="135" r="75" stroke="#D4B483" strokeWidth="3" />
        <circle cx="135" cy="135" r="62" stroke="#D4B483" strokeWidth="1.5" strokeDasharray="6 6" />
        <path d="M85 110 C105 95, 130 105, 150 90" stroke="#C84B31" strokeWidth="6" strokeLinecap="round" />
        <path d="M80 130 C105 115, 135 125, 160 110" stroke="#D4B483" strokeWidth="6" strokeLinecap="round" />
        <path d="M90 150 C115 135, 140 145, 165 130" stroke="#C84B31" strokeWidth="6" strokeLinecap="round" />
        <path d="M110 70 Q105 55 115 40" stroke="#FFFDF9" strokeWidth="2" strokeLinecap="round" />
        <path d="M135 62 Q130 47 140 32" stroke="#FFFDF9" strokeWidth="2" strokeLinecap="round" />
        <path d="M160 72 Q155 57 165 42" stroke="#FFFDF9" strokeWidth="2" strokeLinecap="round" />
      </svg>

      <div className="relative z-10 p-6 sm:p-9">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
          <span className="font-kr text-xs font-bold text-gold">{KO.unlimitedPork}</span>
          <span className="text-white/40">{"\u2022"}</span>
          <span className="text-xs font-medium text-cream/90">{SITE.branch}</span>
        </div>

        <h2 className="mb-3 font-display text-3xl font-black leading-[1.08] tracking-tight text-cream-light sm:text-5xl">
          KAIN SULIT,
          <br />
          <span className="text-gold">BUSOG TODO!</span>
        </h2>

        <p className="mb-6 max-w-md text-sm leading-relaxed text-cream/85 sm:text-base">
          Your favorite unlimited Korean BBQ experience in Santa Rosa, Laguna. Sizzling premium cuts, bottomless banchan, and zero time-limit stress.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <BookButton className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-terracotta px-6 py-3.5 font-display text-base font-bold text-white shadow-lg shadow-terracotta/30 transition-all hover:bg-terracotta-hover active:scale-[0.98] sm:w-auto">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="3" ry="3" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Book a Table
          </BookButton>
          <a href="#tiers" className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-6 py-3.5 font-display text-base font-bold text-cream-light transition-all hover:bg-white/20 active:scale-[0.98] sm:w-auto">
            View Unli Tiers
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>

        <div className="mt-7 grid grid-cols-3 gap-2 border-t border-white/15 pt-5 text-center sm:text-left">
          <div>
            <p className="font-display text-base font-extrabold text-gold sm:text-lg">Starts {PESO}{TIERS[0].price}</p>
            <p className="text-[11px] text-cream/70">Unli Pork Set</p>
          </div>
          <div>
            <p className="font-display text-base font-extrabold text-cream-light sm:text-lg">8+ Sides</p>
            <p className="text-[11px] text-cream/70">Refillable Banchan</p>
          </div>
          <div>
            <p className="font-display text-base font-extrabold text-cream-light sm:text-lg">No Timer</p>
            <p className="text-[11px] text-cream/70">Chill Barkada Feast</p>
          </div>
        </div>
      </div>
    </section>
  );
}

import BookButton from "./BookButton";

const link = "flex flex-col items-center justify-center rounded-xl py-1.5 text-charcoal transition-colors hover:text-terracotta-ink active:bg-cream";

export default function MobileNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/40 bg-cream-light/95 px-2 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] shadow-nav backdrop-blur-md md:hidden" aria-label="Mobile Bottom Navigation">
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
        <a href="#tiers" className={link}>
          <svg className="mb-0.5 h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          <span className="text-[11px] font-bold">Menu</span>
        </a>

        <a href="#loyalty" className={link}>
          <svg className="mb-0.5 h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
          </svg>
          <span className="text-[11px] font-bold">Rewards</span>
        </a>

        <BookButton className="flex flex-col items-center justify-center rounded-xl py-1.5 text-terracotta-ink transition-colors active:bg-terracotta-soft">
          <svg className="mb-0.5 h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="3" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span className="text-[11px] font-extrabold">Reserve</span>
        </BookButton>

        <a href="#location" className={link}>
          <svg className="mb-0.5 h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <circle cx="12" cy="11" r="3" />
          </svg>
          <span className="text-[11px] font-bold">Location</span>
        </a>
      </div>
    </nav>
  );
}

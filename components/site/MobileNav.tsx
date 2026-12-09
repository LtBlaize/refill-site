import BookButton from "./BookButton";

const link =
  "flex min-h-12 flex-col items-center justify-center rounded-sm py-1.5 text-caramel-tint transition-colors hover:text-white active:bg-ember-raised";

function Icon({ d, children }: { d?: string; children?: React.ReactNode }) {
  return (
    <svg className="mb-0.5 h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
      {d ? <path strokeLinecap="round" strokeLinejoin="round" d={d} /> : children}
    </svg>
  );
}

export default function MobileNav() {
  return (
    <nav
      className="surface-dark fixed inset-x-0 bottom-0 z-40 border-t-2 border-caramel px-2 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] md:hidden"
      aria-label="Mobile Bottom Navigation"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
        <a href="#tiers" className={link}>
          <Icon d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          <span className="text-[10px] font-extrabold uppercase tracking-wider">Menu</span>
        </a>

        <a href="#estimator" className={link}>
          <Icon d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          <span className="text-[10px] font-extrabold uppercase tracking-wider">Estimate</span>
        </a>

        <a href="#side-dishes" className={link}>
          <Icon d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          <span className="text-[10px] font-extrabold uppercase tracking-wider">Sides</span>
        </a>

        <BookButton className="flex min-h-12 flex-col items-center justify-center rounded-sm bg-orange py-1.5 text-white transition-colors hover:bg-orange-dark active:bg-orange-dark">
          <Icon>
            <rect x="3" y="4" width="18" height="18" rx="3" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </Icon>
          <span className="text-[10px] font-extrabold uppercase tracking-wider">Reserve</span>
        </BookButton>
      </div>
    </nav>
  );
}

import BookButton from "./BookButton";
import Logo from "./Logo";
import { NAV, SITE } from "@/lib/site-data";

export default function Header() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-charcoal focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-cream-light">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-charcoal/15 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2">
        <a href="#" className="group flex shrink-0 items-center" aria-label="Samgyupbob, back to top">
          <div className="relative h-12 shrink-0 sm:h-14">
            <Logo priority />
          </div>
          <span className="sr-only">SAMGYUPBOB, Santa Rosa, Laguna</span>
        </a>

        <div className="flex items-center gap-5">
          <nav aria-label="Main" className="hidden items-center gap-6 whitespace-nowrap text-sm font-semibold text-charcoal-light md:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="transition-colors hover:text-crimson">
                {n.label}
              </a>
            ))}
          </nav>
          <p className="hidden text-xs font-semibold text-charcoal-muted lg:block">{SITE.hours}</p>
          <BookButton className="btn-primary px-5! py-2.5! text-sm">Reserve</BookButton>
        </div>
      </div>
    </header>
    </>
  );
}
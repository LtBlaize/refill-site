import BookButton from "./BookButton";
import Logo from "./Logo";
import { KO, NAV, SITE } from "@/lib/site-data";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-gold/30 bg-cream-light/95 backdrop-blur-md transition-all">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-2.5">
        <a href="#" className="group flex shrink-0 items-center gap-3 focus:outline-none">
          <div className="relative h-12 w-12 shrink-0 transition-transform duration-300 group-hover:scale-105">
            <Logo />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-kr text-xs font-black tracking-wider text-terracotta-ink">{KO.samgyupsal}</span>
              <span className="h-1 w-1 rounded-full bg-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-widest text-charcoal-muted">Santa Rosa</span>
            </div>
            <h1 className="whitespace-nowrap font-display text-lg font-extrabold leading-tight tracking-tight text-charcoal">
              SAMGYUPBOB <span className="text-terracotta-ink">UNLI</span>
            </h1>
          </div>
        </a>

        <div className="flex items-center gap-3">
          <nav className="mr-2 hidden items-center gap-5 whitespace-nowrap text-sm font-semibold text-charcoal-light md:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="transition-colors hover:text-terracotta-ink">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-1.5 rounded-full border border-gold/40 bg-cream px-3 py-1.5 sm:flex md:hidden">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-600" />
            <span className="text-xs font-bold text-charcoal">{SITE.hours}</span>
          </div>
          <BookButton className="rounded-full bg-terracotta px-4 py-2.5 font-display text-xs font-bold text-white shadow-sm transition-all hover:bg-terracotta-hover active:scale-95 sm:text-sm">
            Reserve
          </BookButton>
        </div>
      </div>
    </header>
  );
}


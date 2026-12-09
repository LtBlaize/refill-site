import BookButton from "./BookButton";
import Logo from "./Logo";
import { NAV } from "@/lib/site-data";
import { getBusiness } from "@/lib/crm";

export default async function Header() {
  const biz = await getBusiness();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-charcoal focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-cream-light">Skip to content</a>
      <header className="sticky top-0 z-40 border-b-2 border-charcoal bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2">
        <a href="#" className="group flex shrink-0 items-center" aria-label="Samgyupbob, back to top">
          <div className="relative h-12 shrink-0 sm:h-14">
            <Logo priority />
          </div>
          <span className="sr-only">SAMGYUPBOB, Santa Rosa, Laguna</span>
        </a>

        <div className="flex items-center gap-5">
          <nav aria-label="Main" className="hidden items-center gap-7 whitespace-nowrap text-xs font-extrabold uppercase tracking-[0.14em] text-charcoal md:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="relative py-2 transition-colors hover:text-orange after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-orange after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <p className="hidden border-l-2 border-charcoal/25 pl-5 text-xs font-bold uppercase tracking-wider text-charcoal-muted lg:block">{biz.hoursText}</p>
          <BookButton className="btn-primary px-5! py-2.5! text-sm">Reserve</BookButton>
        </div>
      </div>
    </header>
    </>
  );
}

import { KO, SITE } from "@/lib/site-data";

export default function Footer() {
  return (
    <footer className="space-y-2 border-t border-gold/30 pb-8 pt-6 text-center">
      <p className="font-display text-sm font-extrabold text-charcoal">
        SAMGYUPBOB UNLIMITED <span className="ml-1 font-kr text-terracotta-ink">{KO.samgyupsal}</span>
      </p>
      <p className="text-xs text-charcoal-muted">
        364 National Highway 1, Brgy. Dila, Santa Rosa, Laguna {"\u2022"} Open Daily {SITE.hours}
      </p>
    </footer>
  );
}

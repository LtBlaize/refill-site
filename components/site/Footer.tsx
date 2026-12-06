import { ADDRESS_FULL, SITE } from "@/lib/site-data";

export default function Footer() {
  return (
    <footer className="hairline-t space-y-2 pb-8 pt-6 text-center">
      <p className="font-display text-sm font-extrabold text-charcoal">SAMGYUPBOB</p>
      <p className="text-xs text-charcoal-muted">
        {ADDRESS_FULL} {"\u2022"} Open Daily {SITE.hours}
      </p>
    </footer>
  );
}
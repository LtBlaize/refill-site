import LatticeCorner from "./LatticeCorner";
import { getBusiness } from "@/lib/crm";

export default async function Footer() {
  const biz = await getBusiness();
  return (
    <footer className="surface-dark relative overflow-hidden border-t-4 border-caramel pt-12 pb-[calc(6.5rem+env(safe-area-inset-bottom))] text-center md:pb-12">
      <LatticeCorner className="absolute left-4 top-4 h-10 w-10 text-caramel/60" />
      <LatticeCorner className="absolute bottom-4 right-4 hidden h-10 w-10 rotate-180 text-caramel/60 md:block" />
      <div className="mx-auto max-w-6xl space-y-4 px-4">
        <p className="font-display text-3xl uppercase tracking-[0.18em] text-parchment sm:text-4xl">SAMGYUPBOB</p>
        <div className="mx-auto h-0.5 w-12 bg-caramel" aria-hidden="true" />
        <p className="mx-auto max-w-xl text-xs leading-relaxed text-caramel-tint sm:text-sm">
          {biz.address} {"\u2022"} Open Daily {biz.hoursText}
        </p>
      </div>
    </footer>
  );
}

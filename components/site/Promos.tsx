import BookButton from "./BookButton";
import LatticeCorner from "./LatticeCorner";
import { getLivePromos } from "@/lib/promos";

const until = new Intl.DateTimeFormat("en-PH", { dateStyle: "medium", timeZone: "Asia/Manila" });

export default async function Promos() {
  const promos = await getLivePromos();
  if (promos.length === 0) return null;
  return (
    <div className="space-y-4">
      {promos.map((p) => (
        <div key={p.id} className="relative overflow-hidden bg-charcoal px-6 py-7 text-cream-light sm:px-10 sm:py-8">
          <LatticeCorner className="pointer-events-none absolute left-1.5 top-1.5 h-10 w-10 text-caramel/70" />
          <LatticeCorner className="pointer-events-none absolute bottom-1.5 right-1.5 h-10 w-10 rotate-180 text-caramel/70" />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 break-words">
              {p.badge && (
                <span className="inline-block bg-crimson px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-white">
                  {p.badge}
                </span>
              )}
              <h2 className="mt-2 font-display text-2xl font-black leading-tight sm:text-3xl">{p.title}</h2>
              {p.description && <p className="mt-1 whitespace-pre-line text-sm text-cream/80">{p.description}</p>}
              {p.ends_on && (
                <p className="mt-1 text-xs text-cream/60">Until {until.format(new Date(`${p.ends_on}T12:00:00+08:00`))}</p>
              )}
            </div>
            <BookButton className="btn-primary w-full shrink-0 sm:w-auto">Inquire via Messenger</BookButton>
          </div>
        </div>
      ))}
    </div>
  );
}
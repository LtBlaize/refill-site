import type { ReactNode } from "react";
import { PESO } from "@/lib/site-data";

const ic = "h-8 w-8";

const ITEMS: { ko: string; name: string; desc: string; bg: string; icon: ReactNode }[] = [
  {
    ko: "\uBC30\uCD94\uAE40\uCE58",
    name: "House Kimchi",
    desc: "Crisp fermented napa cabbage, tangy & spicy.",
    bg: "bg-terracotta-soft",
    icon: (
      <svg className={ic} viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M8 24C10 15 18 11 27 14C29 19 25 26 17 27C11 28 7 26 8 24Z" fill="#C84B31" />
        <path d="M12 22C15 18 20 16 24 17" stroke="#FFFDF9" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="15" cy="14" r="1.5" fill="#7C9A5E" />
      </svg>
    ),
  },
  {
    ko: "\uC5B4\uBB35\uBCF6\uC74C",
    name: "Fish Cake (Odeng)",
    desc: "Sweet-savory soy glazed Korean fish cakes.",
    bg: "bg-amber-100/70",
    icon: (
      <svg className={ic} viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M10 14C14 11 22 11 26 14L24 24C20 26 16 26 12 24L10 14Z" fill="#D4B483" />
        <path d="M13 17H23M14 21H22" stroke="#2A1D17" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    ko: "\uC54C\uAC10\uC790\uC870\uB9BC",
    name: "Potato Marbles",
    desc: "Braised baby potatoes in sesame soy glaze.",
    bg: "bg-orange-100/70",
    icon: (
      <svg className={ic} viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="14" cy="21" r="5" fill="#B5935F" />
        <circle cx="23" cy="20" r="5.5" fill="#D4B483" />
        <circle cx="18" cy="14" r="4.5" fill="#C88A4B" />
        <circle cx="18" cy="13" r="1" fill="#FFFDF9" />
      </svg>
    ),
  },
  {
    ko: "\uC7A1\uCC44",
    name: "Classic Japchae",
    desc: "Stir-fried glass noodles with crisp veggies.",
    bg: "bg-stone-100",
    icon: (
      <svg className={ic} viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M9 18C13 13 23 23 27 17" stroke="#453229" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M10 22C15 17 21 26 26 21" stroke="#6B564B" strokeWidth="2" strokeLinecap="round" />
        <circle cx="15" cy="16" r="1.5" fill="#C84B31" />
        <circle cx="22" cy="22" r="1.5" fill="#65A30D" />
      </svg>
    ),
  },
  {
    ko: `\uACC4\uB780\uCC1C \u2022 ${PESO}399 Set`,
    name: "Steamed Egg",
    desc: "Volcanic fluffy Gyeran-jjim in hot stone bowl.",
    bg: "bg-yellow-100/80",
    icon: (
      <svg className={ic} viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M8 20H28L25 27H11L8 20Z" fill="#2A1D17" />
        <path d="M9 20C9 14 27 14 27 20" fill="#FACC15" />
        <circle cx="18" cy="16" r="1.5" fill="#16A34A" />
      </svg>
    ),
  },
  {
    ko: `\uCF58\uCE58\uC988 \u2022 ${PESO}399 Set`,
    name: "Cheesy Corn",
    desc: "Gooey mozzarella melted over sweet kernel corn.",
    bg: "bg-amber-100",
    icon: (
      <svg className={ic} viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect x="8" y="16" width="20" height="9" rx="4.5" fill="#FEF08A" stroke="#EAB308" strokeWidth="1.5" />
        <circle cx="14" cy="20" r="1.5" fill="#CA8A04" />
        <circle cx="18" cy="21" r="1.5" fill="#CA8A04" />
        <circle cx="22" cy="20" r="1.5" fill="#CA8A04" />
      </svg>
    ),
  },
  {
    ko: "\uC308\uC7A5 & \uAE30\uB984\uC7A5",
    name: "Ssamjang & Dips",
    desc: "Roasted sesame oil w/ salt, Ssamjang & cheese dip.",
    bg: "bg-terracotta-soft",
    icon: (
      <svg className={ic} viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="14" cy="20" r="6" fill="#C84B31" />
        <circle cx="23" cy="18" r="5" fill="#D4B483" />
        <circle cx="14" cy="20" r="2" fill="#FFFDF9" />
      </svg>
    ),
  },
];

export default function Banchan() {
  return (
    <section id="banchan" className="scroll-mt-20 space-y-4">
      <div className="flex items-end justify-between">
        <div>
          <span className="font-kr text-xs font-bold text-terracotta-ink">
            {"\uBB34\uD55C \uBC18\uCC2C"} {"\u2022"} Bottomless Sides
          </span>
          <h3 className="mt-0.5 font-display text-2xl font-extrabold text-charcoal">Banchan &amp; Signature Dips</h3>
        </div>
        <span className="hidden text-xs text-charcoal-muted sm:inline">Swipe to explore {"\u2192"}</span>
      </div>

      <div className="no-scrollbar -mx-4 flex gap-3.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        {ITEMS.map((it) => (
          <div
            key={it.name}
            className="flex min-w-[155px] shrink-0 flex-col justify-between rounded-2xl border border-gold/35 bg-cream-light p-4 shadow-sm sm:min-w-[170px]"
          >
            <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-2xl ${it.bg}`}>{it.icon}</div>
            <div>
              <span className="font-kr text-[11px] font-bold text-terracotta-ink">{it.ko}</span>
              <h4 className="font-display text-sm font-extrabold text-charcoal">{it.name}</h4>
              <p className="mt-0.5 text-[11px] leading-snug text-charcoal-muted">{it.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

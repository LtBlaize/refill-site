import { messageLink } from "@/lib/contact";
import ReservationForm from "./ReservationForm";
import { DEFAULT_FORM } from "@/lib/reservation";

const MAPS_URL = "https://maps.google.com/?q=364+National+Highway+1+Brgy+Dila+Santa+Rosa+Laguna";

export default function Location() {
  const messageHref = messageLink();
  return (
    <section id="location" className="scroll-mt-20 space-y-5">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-terracotta-ink">Visit Us in Laguna</span>
        <h3 className="mt-0.5 font-display text-2xl font-extrabold text-charcoal">Location, Hours &amp; Booking</h3>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
        <div className="flex flex-col justify-between space-y-5 rounded-3xl border border-gold/40 bg-cream-light p-5 shadow-card md:col-span-5">
          <div>
            <div className="relative mb-4 flex h-40 items-center justify-center overflow-hidden rounded-2xl border border-gold/30 bg-cream">
              <svg className="h-full w-full" viewBox="0 0 300 160" fill="none" aria-hidden="true">
                <rect width="300" height="160" fill="#F7F2E8" />
                <path d="M-10 120 L310 45" stroke="#FFFDF9" strokeWidth="18" />
                <path d="M-10 120 L310 45" stroke="#D4B483" strokeWidth="2" strokeDasharray="6 4" />
                <path d="M110 -10 L165 170" stroke="#FFFDF9" strokeWidth="12" />
                <rect x="155" y="42" width="52" height="32" rx="8" fill="#EDE4D3" />
                <text x="148" y="138" fill="#6B564B" fontFamily="sans-serif" fontSize="9" fontWeight="700" transform="rotate(-14 148 138)">
                  NATIONAL HIGHWAY 1
                </text>
                <g transform="translate(142, 48)">
                  <circle cx="18" cy="34" r="10" fill="#C84B31" fillOpacity="0.25" />
                  <path d="M18 4C11.37 4 6 9.37 6 16C6 24.5 18 35 18 35C18 35 30 24.5 30 16C30 9.37 24.63 4 18 4Z" fill="#C84B31" />
                  <circle cx="18" cy="16" r="5" fill="#FFFDF9" />
                </g>
              </svg>
              <span className="absolute left-2.5 top-2.5 rounded-full bg-charcoal/90 px-2.5 py-1 text-[10px] font-bold text-cream-light">
                Brgy. Dila Highway
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-terracotta-soft text-terracotta-ink">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-charcoal">Restaurant Address</h4>
                  <p className="mt-0.5 text-xs leading-relaxed text-charcoal-light">
                    364 National Highway 1, Brgy. Dila,
                    <br />
                    City of Santa Rosa, Laguna
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gold/25 text-charcoal">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 3" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-charcoal">Opening Hours</h4>
                  <p className="mt-0.5 text-xs text-charcoal-light">
                    <strong>11:00 AM {"\u2013"} 10:00 PM</strong> Daily
                    <br />
                    <span className="text-[11px] text-charcoal-muted">Last call for grill refills at 9:30 PM</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-xl bg-charcoal px-3 py-3 font-display text-xs font-bold text-cream-light transition-all hover:bg-charcoal-light active:scale-95"
            >
              <svg className="h-4 w-4 text-gold" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
              Get Directions
            </a>
            {messageHref && (
              <a
                href={messageHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-gold/50 bg-cream px-3 py-3 font-display text-xs font-bold text-charcoal transition-all hover:bg-gold/30 active:scale-95"
              >
                <svg className="h-4 w-4 text-terracotta-ink" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Message Us
              </a>
            )}</div>
        </div>

        <div className="rounded-3xl border border-gold/40 bg-cream-light p-5 shadow-card sm:p-6 md:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h4 className="font-display text-lg font-extrabold text-charcoal">Reserve Your Grill Table</h4>
              <p className="text-xs text-charcoal-muted">Skip the queue{"\u2014"}pre-heat your grill before you arrive!</p>
            </div>
            <span className="rounded-full bg-terracotta-soft px-2.5 py-1 font-kr text-xs font-bold text-terracotta-ink">
              {"\uC608\uC57D"}
            </span>
          </div>

          <ReservationForm variant="inline" defaults={DEFAULT_FORM} />
        </div>
      </div>
    </section>
  );
}



import { messageLink } from "@/lib/contact";
import ReservationForm from "./ReservationForm";
import { DEFAULT_FORM } from "@/lib/reservation";
import { ADDRESS_FULL, MAPS_URL, SITE } from "@/lib/site-data";

const term = "text-xs font-bold uppercase tracking-wider text-charcoal-muted";

export default function Location() {
  const messageHref = messageLink();
  return (
    <section id="location" className="scroll-mt-20">
      <div className="mb-6">
        <span className="font-brush text-2xl leading-none text-crimson sm:text-3xl">Visit us in Laguna</span>
        <h2 className="mt-1 font-display text-2xl font-extrabold text-charcoal sm:text-3xl">
          Location, Hours &amp; Booking
        </h2>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="hairline flex aspect-[4/3] w-full items-center justify-center bg-cream-dark">
            <span className="text-xs font-semibold text-charcoal-muted">Placeholder photo</span>
          </div>

          <dl className="mt-6 space-y-5">
            <div>
              <dt className={term}>Address</dt>
              <dd className="mt-1 text-sm text-charcoal">{ADDRESS_FULL}</dd>
            </div>
            <div>
              <dt className={term}>Hours</dt>
              <dd className="mt-1 text-sm text-charcoal">
                <strong>{SITE.hours}</strong> Daily
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Google Maps {"\u2197"}
            </a>
            {messageHref && (
              <a href={messageHref} target="_blank" rel="noopener noreferrer" className="btn-tertiary">
                Message Us {"\u2197"}
              </a>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <h3 className="font-display text-xl font-extrabold text-charcoal">Reserve Your Grill Table</h3>
          <p className="mb-4 text-xs text-charcoal-muted">
            Send a request on Messenger. Your table is confirmed once our staff reply.
          </p>
          <ReservationForm variant="inline" defaults={DEFAULT_FORM} />
        </div>
      </div>
    </section>
  );
}
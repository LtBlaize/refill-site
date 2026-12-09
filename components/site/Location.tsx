import { messageLink } from "@/lib/contact";
import Photo from "./Photo";
import ReservationForm from "./ReservationForm";
import { DEFAULT_FORM } from "@/lib/reservation";
import { getBusiness } from "@/lib/crm";

const term = "text-xs font-extrabold uppercase tracking-[0.18em] text-charcoal-muted";

export default async function Location() {
  const biz = await getBusiness();
  const messageHref = biz.messengerLink || messageLink();
  return (
    <section id="location" className="scroll-mt-20">
      <div className="mb-8">
        <span className="font-brush text-2xl leading-none text-terracotta-ink sm:text-3xl">Visit us in Laguna</span>
        <h2 className="mt-2 font-display text-[clamp(2.4rem,6vw,4.5rem)] uppercase leading-[0.95] text-charcoal">
          Location, Hours &amp; Booking
        </h2>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="relative">
            <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 border-2 border-caramel" />
            <Photo slot="interior" ratio="css" sizes="(min-width: 1024px) 40vw, 100vw" className="relative aspect-[4/3] w-full" />
          </div>

          <dl className="mt-10 space-y-5">
            <div>
              <dt className={term}>Address</dt>
              <dd className="mt-1 text-base text-charcoal">{biz.address}</dd>
            </div>
            <div>
              <dt className={term}>Hours</dt>
              <dd className="mt-1 text-base text-charcoal">
                <strong>{biz.hoursText}</strong> Daily
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href={biz.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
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
          <div className="border-2 border-charcoal p-5 sm:p-8">
            <h3 className="font-display text-3xl uppercase leading-none text-charcoal">Reserve Your Grill Table</h3>
            <p className="mb-5 mt-2 text-xs text-charcoal-muted">
              Send a request on Messenger. Your table is confirmed once our staff reply.
            </p>
            <ReservationForm variant="inline" defaults={DEFAULT_FORM} />
          </div>
        </div>
      </div>
    </section>
  );
}
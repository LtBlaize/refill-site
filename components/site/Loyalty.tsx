import Promos from "./Promos";
import LoyaltyCard3D from "./LoyaltyCard3D";
import cardFront from "@/public/loyalty/card-front.png";
import cardBack from "@/public/loyalty/card-back.png";

const OFFERS_URL = "https://crm.fluxpoint-os.com/api/site/samgyupbob";

async function getVoucherEnabled(): Promise<boolean> {
  try {
    const res = await fetch(OFFERS_URL, { next: { revalidate: 60 } });
    if (!res.ok) return false;
    const data = (await res.json()) as { voucherEnabled?: boolean };
    return data.voucherEnabled === true;
  } catch {
    return false;
  }
}

export default async function Loyalty() {
  const voucherEnabled = await getVoucherEnabled();
  return (
    <section id="loyalty" className="scroll-mt-20 space-y-12">
      <Promos />

      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <span className="font-brush text-2xl leading-none text-terracotta-ink sm:text-3xl">Rewards</span>
          <h2 className="mt-2 font-display text-[clamp(2.4rem,6vw,4.5rem)] uppercase leading-[0.95] text-charcoal">
            12-Stamp Suki Card
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-charcoal-light sm:text-base">
            A physical card issued at the restaurant: 100 cards, 12 stamps, with rewards at stamp 6 and stamp 12.
          </p>
          <p className="mt-3 max-w-md text-sm text-charcoal-muted">
            This is a preview of the in-store card, not an online stamp tracker. Reward details are confirmed at the restaurant.
          </p>

          <div className="mt-6 grid max-w-md grid-cols-2 gap-3">
            {[6, 12].map((n) => (
              <div key={n} className="border-2 border-charcoal bg-cream-light p-4">
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-charcoal-muted">Stamp</p>
                <p className="font-display text-5xl leading-none text-terracotta-ink">{n}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-charcoal">Reward</p>
              </div>
            ))}
          </div>

          {voucherEnabled && (
            <div className="surface-dark mt-3 flex max-w-md items-center gap-4 p-4">
              <span className="font-display text-5xl leading-none text-orange">50%</span>
              <div>
                <p className="font-display text-lg uppercase leading-tight text-parchment">Off</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-parchment/75">Kids 4ft &amp; Below</p>
              </div>
            </div>
          )}

          {voucherEnabled && (
            <a href="https://crm.fluxpoint-os.com/join/samgyupbob" className="btn-primary mt-6 w-full sm:w-auto">
              Join and get a welcome voucher
            </a>
          )}
        </div>

        <div className="corner-brackets relative bg-cream-dark/70 px-4 py-10">
          <LoyaltyCard3D front={cardFront} back={cardBack} />
        </div>
      </div>
    </section>
  );
}
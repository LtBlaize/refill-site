import { getBusiness } from "@/lib/crm";

export default async function Notice() {
  const biz = await getBusiness();
  if (!biz.temporarilyClosed && !biz.promo) return null;
  return (
    <div role="status" className="bg-charcoal px-4 py-2 text-center text-xs font-bold uppercase tracking-widest text-cream-light">
      {biz.temporarilyClosed ? "We are temporarily closed. Please check back soon." : biz.promo}
    </div>
  );
}

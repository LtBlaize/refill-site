import SideDishes from "@/components/site/SideDishes";
import BookingProvider from "@/components/site/BookingProvider";
import { CrmProvider } from "@/components/site/crm-context";
import { getBusiness } from "@/lib/crm";
import Finale from "@/components/site/Finale";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import JsonLd from "@/components/site/JsonLd";
import Loyalty from "@/components/site/Loyalty";
import Location from "@/components/site/Location";
import Notice from "@/components/site/Notice";
import MobileNav from "@/components/site/MobileNav";
import TierExplorer from "@/components/site/TierExplorer";

// Refresh owner promos from the CRM about once a minute.
export const revalidate = 60;

export default async function SiteHome() {
  const biz = await getBusiness();
  return (
    <CrmProvider menus={biz.menus} messengerLink={biz.messengerLink} kidDiscountPercent={biz.kidDiscountPercent} shortAddress={biz.shortAddress} timeSlots={biz.timeSlots}>
    <BookingProvider>
      <JsonLd />
      <Notice />
      <Header />
      <main id="main" className="scroll-mt-20">
        <Hero />
        <TierExplorer />
        <SideDishes />
        <div className="mx-auto max-w-6xl px-4 pb-20">
          <Loyalty />
          <div className="mt-20">
            <Location />
          </div>
        </div>
        <Finale />
      </main>
      <Footer />
      <MobileNav />
    </BookingProvider>
    </CrmProvider>
  );
}
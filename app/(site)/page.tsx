import SideDishes from "@/components/site/SideDishes";
import BookingProvider from "@/components/site/BookingProvider";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import JsonLd from "@/components/site/JsonLd";
import Loyalty from "@/components/site/Loyalty";
import Location from "@/components/site/Location";
import MobileNav from "@/components/site/MobileNav";
import TierExplorer from "@/components/site/TierExplorer";

// Refresh owner promos from the CRM about once a minute.
export const revalidate = 60;

export default function SiteHome() {
  return (
    <BookingProvider>
      <JsonLd />
      <Header />
      <main id="main" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-24 pt-5 md:pb-0">
        <Hero />
        <div className="mt-10">
          <TierExplorer />
        </div>
        <div className="mt-14">
          <SideDishes />
        </div>
        <div className="mt-14">
          <Loyalty />
        </div>
        <div className="mt-14">
          <Location />
        </div>
        <div className="mx-auto mt-14 max-w-3xl">
          <Footer />
        </div>
      </main>
      <MobileNav />
    </BookingProvider>
  );
}
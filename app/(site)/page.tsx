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

export default function SiteHome() {
  return (
    <BookingProvider>
      <JsonLd />
      <Header />
      <main className="mx-auto max-w-6xl px-4 pt-5">
        <Hero />
        <div className="mt-10">
          <TierExplorer />
        </div>
        {/* Narrow column until each section is redesigned (phases 7-9) */}
        <div className="mx-auto mt-10 max-w-3xl space-y-10">
          <SideDishes />
          <Loyalty />
          <Location />
          <Footer />
        </div>
      </main>
      <MobileNav />
    </BookingProvider>
  );
}
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import MobileNav from "@/components/site/MobileNav";
import TierExplorer from "@/components/site/TierExplorer";

export default function SiteHome() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl space-y-10 px-4 pt-5">
        <Hero />
        <TierExplorer />
        {/* Phase 3b-ii: Banchan, Loyalty, Location, Footer go here */}
      </main>
      <MobileNav />
    </>
  );
}

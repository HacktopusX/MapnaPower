import { StickyNav } from "@/components/StickyNav";
import { HeroSection } from "@/components/HeroSection";
import { NewsGlassSlider } from "@/components/NewsGlassSlider";
import { FieldsOfActivity } from "@/components/FieldsOfActivity";
import { ExploreGrid } from "@/components/ExploreGrid";
import { StatsBar } from "@/components/StatsBar";
import { LeadershipQuote } from "@/components/LeadershipQuote";
import { SiteFooter } from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <>
      <StickyNav />
      <main id="main-content">
        <HeroSection />
        <NewsGlassSlider />
        <FieldsOfActivity />
        <ExploreGrid />
        <StatsBar />
        <LeadershipQuote />
      </main>
      <SiteFooter />
    </>
  );
}

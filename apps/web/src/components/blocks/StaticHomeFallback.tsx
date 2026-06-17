import { ExploreGrid } from "@/components/ExploreGrid";
import { FieldsOfActivity } from "@/components/FieldsOfActivity";
import { HeroSection } from "@/components/HeroSection";
import { LeadershipQuote } from "@/components/LeadershipQuote";
import { NewsGlassSlider } from "@/components/NewsGlassSlider";
import { StatsBar } from "@/components/StatsBar";

/** Hardcoded homepage when CMS is offline (same order as seeded layout). */
export function StaticHomeFallback() {
  return (
    <>
      <HeroSection />
      <NewsGlassSlider />
      <FieldsOfActivity />
      <ExploreGrid />
      <StatsBar />
      <LeadershipQuote />
    </>
  );
}

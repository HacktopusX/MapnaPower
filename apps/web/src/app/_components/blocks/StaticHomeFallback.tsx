import { ExploreGrid } from "../ExploreGrid";
import { FieldsOfActivity } from "../FieldsOfActivity";
import { HeroSection } from "../HeroSection";
import { LeadershipQuote } from "../LeadershipQuote";
import { NewsGlassSlider } from "../NewsGlassSlider";
import { StatsBar } from "../StatsBar";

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

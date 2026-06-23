import { ExploreGrid } from "../ExploreGrid";
import { FieldsOfActivity } from "../FieldsOfActivity";
import { HeroSection } from "../HeroSection";
import { LeadershipQuote } from "../LeadershipQuote";
import { StatsBar } from "../StatsBar";

/** Hardcoded homepage when CMS is offline (same order as seeded layout). */
export function StaticHomeFallback() {
  return (
    <>
      <HeroSection />
      <FieldsOfActivity />
      <ExploreGrid />
      <StatsBar />
      <LeadershipQuote />
    </>
  );
}

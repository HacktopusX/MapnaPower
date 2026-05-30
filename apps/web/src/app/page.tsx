import { StickyNav } from "@/components/StickyNav";
import { HeroSection } from "@/components/HeroSection";
import { FieldsOfActivity } from "@/components/FieldsOfActivity";
import { StatsBar } from "@/components/StatsBar";
import { LeadershipQuote } from "@/components/LeadershipQuote";
import { NewsGrid } from "@/components/NewsGrid";
import { SiteFooter } from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <>
      <StickyNav />
      <main id="main-content">
        <HeroSection />
        <FieldsOfActivity />
        <StatsBar />
        <LeadershipQuote />
        <NewsGrid />
      </main>
      <SiteFooter />
    </>
  );
}

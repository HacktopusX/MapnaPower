import type { Metadata } from "next";

import { NewsFeaturedSpotlight } from "@/components/news/NewsFeaturedSpotlight";
import { NewsFeedSection } from "@/components/news/NewsFeedSection";
import { NewsHeroSection } from "@/components/news/NewsHeroSection";
import { NewsLatestTicker } from "@/components/news/NewsLatestTicker";
import { NewsMilestoneTimeline } from "@/components/news/NewsMilestoneTimeline";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SiteFooter } from "@/components/SiteFooter";
import { StickyNav } from "@/components/StickyNav";

export const metadata: Metadata = {
  title: "News — MAPNA Group",
  description:
    "MAPNA Group news — operational milestones, commissioning, strategic partnerships, and technology leadership across power, water, oil & gas, and rail.",
};

export default function NewsPage() {
  return (
    <>
      <StickyNav />
      <main id="main-content" className="text-text-on-light">
        <NewsHeroSection />
        <NewsFeaturedSpotlight />
        <NewsFeedSection />
        <NewsMilestoneTimeline />
        <NewsLatestTicker />
      </main>
      <SiteFooter />
      <ScrollToTop />
    </>
  );
}

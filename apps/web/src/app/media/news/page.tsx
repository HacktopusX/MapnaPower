import { NewsFeaturedSpotlight } from "@/components/news/NewsFeaturedSpotlight";
import { NewsFeedSection } from "@/components/news/NewsFeedSection";
import { NewsHeroSection } from "@/components/news/NewsHeroSection";
import { NewsLatestTicker } from "@/components/news/NewsLatestTicker";
import { NewsMilestoneTimeline } from "@/components/news/NewsMilestoneTimeline";
import { ScrollToTop } from "@/components/ScrollToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { StickyNav } from "@/components/StickyNav";
import {
  buildPageGraphSchema,
  buildPageMetadata,
  MEDIA_BREADCRUMB,
} from "@/lib/seo";

const PATH = "/media/news";
const TITLE = "News";
const DESCRIPTION =
  "MAPNA Group news — operational milestones, commissioning, strategic partnerships, and technology leadership across power, water, oil & gas, and rail.";

export const metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const pageSchema = buildPageGraphSchema(TITLE, DESCRIPTION, PATH, [
  { name: "Home", path: "/" },
  MEDIA_BREADCRUMB,
]);

export default function NewsPage() {
  return (
    <>
      <JsonLd data={pageSchema} />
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

import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildPageGraphSchema,
  buildPageMetadata,
  MEDIA_BREADCRUMB,
} from "@/lib/seo";
import { NewsFeaturedSpotlight } from "./_components/NewsFeaturedSpotlight";
import { NewsFeedSection } from "./_components/NewsFeedSection";
import { NewsHeroSection } from "./_components/NewsHeroSection";
import { NewsLatestTicker } from "./_components/NewsLatestTicker";
import { NewsMilestoneTimeline } from "./_components/NewsMilestoneTimeline";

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
      <NewsHeroSection />
      <NewsFeaturedSpotlight />
      <NewsFeedSection />
      <NewsMilestoneTimeline />
      <NewsLatestTicker />
    </>
  );
}

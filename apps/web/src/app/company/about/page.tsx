import { StickyNav } from "@/components/StickyNav";
import { SiteFooter } from "@/components/SiteFooter";
import { ScrollToTop } from "@/components/ScrollToTop";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutIntroSection } from "@/components/about/AboutIntroSection";
import { AboutHistorySection } from "@/components/about/AboutHistorySection";
import { AboutPioneerSection } from "@/components/about/AboutPioneerSection";
import { AboutHonorsSection } from "@/components/about/AboutHonorsSection";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildPageGraphSchema,
  buildPageMetadata,
  COMPANY_BREADCRUMB,
} from "@/lib/seo";

const PATH = "/company/about";
const TITLE = "About MAPNA Group";
const DESCRIPTION =
  "Get to know MAPNA Group — a diversified industrial enterprise with 70+ subsidiaries across power, oil & gas, rail, and more.";

export const metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const pageSchema = buildPageGraphSchema(TITLE, DESCRIPTION, PATH, [
  { name: "Home", path: "/" },
  COMPANY_BREADCRUMB,
  { name: TITLE, path: PATH },
]);

export default function AboutPage() {
  return (
    <>
      <JsonLd data={pageSchema} />
      <StickyNav />
      <main id="main-content" className="text-text-on-light">
        <AboutHero />
        <AboutIntroSection />
        <AboutHistorySection />
        <AboutPioneerSection />
        <AboutHonorsSection />
      </main>
      <SiteFooter />
      <ScrollToTop />
    </>
  );
}

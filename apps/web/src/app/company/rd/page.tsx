import { RdContentSlider } from "@/components/rd/RdContentSlider";
import { RdIntroSection } from "@/components/rd/RdIntroSection";
import { ScrollToTop } from "@/components/ScrollToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { StickyNav } from "@/components/StickyNav";
import {
  buildPageGraphSchema,
  buildPageMetadata,
  COMPANY_BREADCRUMB,
} from "@/lib/seo";

const PATH = "/company/rd";
const TITLE = "Research & Development";
const DESCRIPTION =
  "MAPNA Group research and development — product roadmaps, technology management, knowledge sharing, and indigenous innovation across power and rail industries.";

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

export default function ResearchDevelopmentPage() {
  return (
    <>
      <JsonLd data={pageSchema} />
      <StickyNav />
      <main id="main-content" className="text-text-on-light">
        <RdIntroSection />
        <RdContentSlider />
      </main>
      <SiteFooter />
      <ScrollToTop />
    </>
  );
}

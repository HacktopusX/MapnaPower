import { AwardsGallerySection } from "@/components/awards/AwardsGallerySection";
import { AwardsIntroSection } from "@/components/awards/AwardsIntroSection";
import { ScrollToTop } from "@/components/ScrollToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { StickyNav } from "@/components/StickyNav";
import {
  buildPageGraphSchema,
  buildPageMetadata,
  COMPANY_BREADCRUMB,
} from "@/lib/seo";

const PATH = "/company/awards";
const TITLE = "Awards & Honors";
const DESCRIPTION =
  "MAPNA Group awards and honors — corporate recognition, industry awards, and excellence certifications earned over nearly three decades of operation.";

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

export default function AwardsPage() {
  return (
    <>
      <JsonLd data={pageSchema} />
      <StickyNav />
      <main id="main-content" className="text-text-on-light">
        <AwardsIntroSection />
        <AwardsGallerySection />
      </main>
      <SiteFooter />
      <ScrollToTop />
    </>
  );
}

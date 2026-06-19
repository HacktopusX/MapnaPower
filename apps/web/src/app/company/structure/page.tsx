import { ScrollToTop } from "@/components/ScrollToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { StickyNav } from "@/components/StickyNav";
import { StructureDiagramSection } from "@/components/structure/StructureDiagramSection";
import { StructureIntroSection } from "@/components/structure/StructureIntroSection";
import {
  buildPageGraphSchema,
  buildPageMetadata,
  COMPANY_BREADCRUMB,
} from "@/lib/seo";

const PATH = "/company/structure";
const TITLE = "Organizational Structure";
const DESCRIPTION =
  "MAPNA Group organizational structure — corporate governance, business divisions, and operational framework across 70+ subsidiaries.";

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

export default function StructurePage() {
  return (
    <>
      <JsonLd data={pageSchema} />
      <StickyNav />
      <main id="main-content" className="text-text-on-light">
        <StructureIntroSection />
        <StructureDiagramSection />
      </main>
      <SiteFooter />
      <ScrollToTop />
    </>
  );
}

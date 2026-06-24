import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildPageGraphSchema,
  buildPageMetadata,
  COMPANY_BREADCRUMB,
} from "@/lib/seo/metadata";
import { AwardsGallerySection } from "./_components/AwardsGallerySection";
import { AwardsIntroSection } from "./_components/AwardsIntroSection";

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
      <AwardsIntroSection />
      <AwardsGallerySection />
    </>
  );
}

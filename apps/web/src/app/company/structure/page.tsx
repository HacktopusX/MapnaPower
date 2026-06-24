import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildPageGraphSchema,
  buildPageMetadata,
  COMPANY_BREADCRUMB,
} from "@/lib/seo/metadata";
import { StructureDiagramSection } from "./_components/StructureDiagramSection";
import { StructureIntroSection } from "./_components/StructureIntroSection";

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
      <StructureIntroSection />
      <StructureDiagramSection />
    </>
  );
}

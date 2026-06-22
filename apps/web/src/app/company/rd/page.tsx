import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildPageGraphSchema,
  buildPageMetadata,
  COMPANY_BREADCRUMB,
} from "@/lib/seo";
import { RdContentSlider } from "./_components/RdContentSlider";
import { RdIntroSection } from "./_components/RdIntroSection";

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
      <RdIntroSection />
      <RdContentSlider />
    </>
  );
}

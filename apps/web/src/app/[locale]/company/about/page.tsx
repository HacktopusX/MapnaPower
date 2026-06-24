import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildPageGraphSchema,
  buildPageMetadata,
  COMPANY_BREADCRUMB,
} from "@/lib/seo/metadata";
import { AboutHero } from "./_components/AboutHero";
import { AboutHistorySection } from "./_components/AboutHistorySection";
import { AboutHonorsSection } from "./_components/AboutHonorsSection";
import { AboutIntroSection } from "./_components/AboutIntroSection";
import { AboutPioneerSection } from "./_components/AboutPioneerSection";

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
      <AboutHero />
      <AboutIntroSection />
      <AboutHistorySection />
      <AboutPioneerSection />
      <AboutHonorsSection />
    </>
  );
}

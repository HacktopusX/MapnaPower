import { StatsBar } from "@/app/_components/StatsBar";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildPageGraphSchema,
  buildPageMetadata,
  COMPANY_BREADCRUMB,
} from "@/lib/seo/metadata";
import { RD_PORTFOLIO_STATS } from "@/lib/content/company/rd";
import { RdContentSlider } from "./_components/RdContentSlider";
import { RdHero } from "./_components/RdHero";
import { RdMapSection } from "./_components/RdMapSection";

const PATH = "/company/rd";
const TITLE = "Research & Development";
const DESCRIPTION =
  "MAPNA Group R&D and indigenous power generation — flagship combined-cycle and gas turbine facilities, EPC delivery, and technology localization across Iran.";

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
      <RdHero />
      <StatsBar stats={[...RD_PORTFOLIO_STATS]} size="compact" />
      <RdMapSection />
      <RdContentSlider />
    </>
  );
}

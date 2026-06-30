import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo/metadata";
import { getMergedReportCategories } from "@/lib/shareholders/reports.server";

import { ShareholdersContactBand } from "./_components/ShareholdersContactBand";
import { ShareholdersHero } from "./_components/ShareholdersHero";
import { ShareholdersIntroSection } from "./_components/ShareholdersIntroSection";
import { ShareholdersQuickNav } from "./_components/ShareholdersQuickNav";
import { ShareholdersReportsSection } from "./_components/ShareholdersReportsSection";

const PATH = "/shareholders";
const TITLE = "Shareholders & Investors";
const DESCRIPTION =
  "Investor relations for MAPNA Group — financial reports, annual and quarterly disclosures, governance documents, and IR contact.";

export const metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const pageSchema = buildPageGraphSchema(TITLE, DESCRIPTION, PATH, [
  { name: "Home", path: "/" },
  { name: TITLE, path: PATH },
]);

export default async function ShareholdersPage() {
  const categories = await getMergedReportCategories();

  return (
    <>
      <JsonLd data={pageSchema} />
      <ShareholdersHero />
      <ShareholdersIntroSection />
      <ShareholdersQuickNav />
      <ShareholdersReportsSection categories={categories} />
      <ShareholdersContactBand />
    </>
  );
}

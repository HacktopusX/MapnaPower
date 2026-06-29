import { JsonLd } from "@/components/seo/JsonLd";
import { getCategoryMeta } from "@/lib/content/shareholders/merge";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo/metadata";
import { getMergedReportsForCategory } from "@/lib/shareholders/reports.server";

import { ShareholdersCategoryView } from "../_components/ShareholdersCategoryView";

const CATEGORY_ID = "quarterly";
const meta = getCategoryMeta(CATEGORY_ID)!;
const PATH = "/shareholders/quarterly-reports";

export const metadata = buildPageMetadata({
  title: meta.title,
  description: meta.description,
  path: PATH,
});

const pageSchema = buildPageGraphSchema(meta.title, meta.description, PATH, [
  { name: "Home", path: "/" },
  { name: "Shareholders", path: "/shareholders" },
  { name: meta.title, path: PATH },
]);

export default async function QuarterlyReportsPage() {
  const reports = await getMergedReportsForCategory(CATEGORY_ID);

  return (
    <>
      <JsonLd data={pageSchema} />
      <ShareholdersCategoryView
        path={PATH}
        title={meta.title}
        description={meta.description}
        reports={reports}
      />
    </>
  );
}

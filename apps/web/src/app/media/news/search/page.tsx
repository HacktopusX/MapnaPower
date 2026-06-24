import { Suspense } from "react";

import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageGraphSchema, buildPageMetadata, MEDIA_BREADCRUMB } from "@/lib/seo/metadata";

import { NewsSearchResults } from "./_components/NewsSearchResults";

const PATH = "/media/news/search";
const TITLE = "Search News";
const DESCRIPTION = "Search MAPNA Group news, announcements, and articles by keyword, sector, category, and date.";

export const metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  noIndex: true,
});

const pageSchema = buildPageGraphSchema(TITLE, DESCRIPTION, PATH, [
  { name: "Home", path: "/" },
  MEDIA_BREADCRUMB,
  { name: "Search", path: PATH },
]);

export default function NewsSearchPage() {
  return (
    <>
      <JsonLd data={pageSchema} />
      <Suspense fallback={<div className="container-content py-24 text-text-muted">Loading search…</div>}>
        <NewsSearchResults />
      </Suspense>
    </>
  );
}

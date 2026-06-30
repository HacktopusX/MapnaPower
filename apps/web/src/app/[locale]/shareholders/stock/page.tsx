import { JsonLd } from "@/components/seo/JsonLd";
import { STOCK_PAGE } from "@/lib/content/shareholders";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo/metadata";

import { ShareholdersStockView } from "../_components/ShareholdersStockView";

export const metadata = buildPageMetadata({
  title: STOCK_PAGE.title,
  description: STOCK_PAGE.description,
  path: STOCK_PAGE.path,
});

const pageSchema = buildPageGraphSchema(
  STOCK_PAGE.title,
  STOCK_PAGE.description,
  STOCK_PAGE.path,
  [
    { name: "Home", path: "/" },
    { name: "Shareholders", path: "/shareholders" },
    { name: STOCK_PAGE.title, path: STOCK_PAGE.path },
  ],
);

export default function StockPage() {
  return (
    <>
      <JsonLd data={pageSchema} />
      <ShareholdersStockView />
    </>
  );
}

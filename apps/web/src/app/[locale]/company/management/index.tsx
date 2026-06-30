import type { Metadata } from "next";

import type { Locale } from "@mapna/config/i18n";

import { buildPageGraphSchema, buildPageMetadata, COMPANY_BREADCRUMB } from "@/lib/seo/metadata";
import { fetchStaticPageSeo } from "@/lib/seo/fetch";

export const PATH = "/company/management";
const STATIC_TITLE = "Management Team";
const STATIC_DESCRIPTION =
  "MAPNA Group management team — Board of Directors, executive board, and working groups guiding strategy and governance across the industrial group.";

export async function generateMetadata(locale: Locale): Promise<Metadata> {
  const seo = await fetchStaticPageSeo(PATH, locale, {
    title: STATIC_TITLE,
    description: STATIC_DESCRIPTION,
  });
  return buildPageMetadata({ ...seo, path: PATH, locale });
}

export const pageSchema = buildPageGraphSchema(STATIC_TITLE, STATIC_DESCRIPTION, PATH, [
  { name: "Home", path: "/" },
  COMPANY_BREADCRUMB,
  { name: STATIC_TITLE, path: PATH },
]);

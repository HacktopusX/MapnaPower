import type { Metadata } from "next";

import type { Locale } from "@mapna/config/i18n";

import { buildPageGraphSchema, buildPageMetadata, MEDIA_BREADCRUMB } from "@/lib/seo/metadata";
import { fetchStaticPageSeo } from "@/lib/seo/fetch";

export const PATH = "/media/publications";
const STATIC_TITLE = "Publications";
const STATIC_DESCRIPTION =
  "Technical papers, engineering insights, and industry perspectives from MAPNA Group — power systems, sustainability, R&D, and corporate strategy.";

export async function generateMetadata(locale: Locale): Promise<Metadata> {
  const seo = await fetchStaticPageSeo(PATH, locale, {
    title: STATIC_TITLE,
    description: STATIC_DESCRIPTION,
  });
  return buildPageMetadata({ ...seo, path: PATH, locale });
}

export const pageSchema = buildPageGraphSchema(STATIC_TITLE, STATIC_DESCRIPTION, PATH, [
  { name: "Home", path: "/" },
  MEDIA_BREADCRUMB,
  { name: STATIC_TITLE, path: PATH },
]);

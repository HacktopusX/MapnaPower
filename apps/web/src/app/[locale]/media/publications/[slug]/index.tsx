import type { Metadata } from "next";

import type { Locale } from "@mapna/config/i18n";

import { getPublicationBySlug as getCmsPublicationBySlug } from "@/lib/cms/payload";
import { getPublicationBySlug } from "@/lib/content/media/publications";
import { buildPageMetadata, NEWS_AUTHOR } from "@/lib/seo/metadata";

export async function generateMetadata(slug: string, locale: Locale): Promise<Metadata> {
  const [cmsPublication, staticPublication] = await Promise.all([
    getCmsPublicationBySlug(slug, locale),
    Promise.resolve(getPublicationBySlug(slug)),
  ]);

  if (!cmsPublication && !staticPublication) {
    return buildPageMetadata({
      title: "Publications",
      description: "Publication — MAPNA Group",
      path: "/media/publications",
      locale,
    });
  }

  const title =
    cmsPublication?.metaTitle?.trim() ||
    cmsPublication?.title?.trim() ||
    staticPublication?.title ||
    "Publications";

  const description =
    cmsPublication?.metaDescription?.trim() ||
    cmsPublication?.excerpt?.trim() ||
    staticPublication?.excerpt ||
    "Publication — MAPNA Group";

  const publishedAt = cmsPublication?.publishedAt ?? staticPublication?.publishedAt;

  const tags =
    cmsPublication?.tags?.map((t) => t.label).filter(Boolean) as string[] | undefined ??
    (staticPublication ? [...staticPublication.tags] : undefined);

  return buildPageMetadata({
    title,
    description,
    path: `/media/publications/${slug}`,
    type: "article",
    publishedTime: publishedAt
      ? publishedAt.includes("T")
        ? publishedAt
        : `${publishedAt}T12:00:00.000Z`
      : undefined,
    authors: [cmsPublication?.authorName ?? staticPublication?.authorName ?? NEWS_AUTHOR],
    section: cmsPublication?.category ?? staticPublication?.category,
    tags,
    locale,
  });
}

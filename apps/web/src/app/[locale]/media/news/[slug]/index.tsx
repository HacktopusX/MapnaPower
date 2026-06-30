import type { Metadata } from "next";

import type { Locale } from "@mapna/config/i18n";

import { getNewsArticleBySlug } from "@/lib/cms/payload";
import { getArticleBySlug } from "@/lib/content/media/news";
import {
  buildArticleGraphSchema,
  buildPageMetadata,
  MEDIA_BREADCRUMB,
  NEWS_AUTHOR,
} from "@/lib/seo/metadata";

export async function generateMetadata(slug: string, locale: Locale): Promise<Metadata> {
  const [cmsArticle, staticArticle] = await Promise.all([
    getNewsArticleBySlug(slug, locale),
    Promise.resolve(getArticleBySlug(slug)),
  ]);

  const title =
    cmsArticle?.metaTitle?.trim() ||
    cmsArticle?.title?.trim() ||
    staticArticle?.title ||
    "News";

  const description =
    cmsArticle?.metaDescription?.trim() ||
    cmsArticle?.excerpt?.trim() ||
    staticArticle?.excerpt ||
    "News article — MAPNA Group";

  if (!cmsArticle && !staticArticle) {
    return buildPageMetadata({
      title: "News",
      description: "News article — MAPNA Group",
      path: "/media/news",
      locale,
    });
  }

  const publishedAt = cmsArticle?.publishedAt ?? staticArticle?.publishedAt;

  return buildPageMetadata({
    title,
    description,
    path: `/media/news/${slug}`,
    type: "article",
    publishedTime: publishedAt
      ? publishedAt.includes("T")
        ? publishedAt
        : `${publishedAt}T12:00:00.000Z`
      : undefined,
    authors: [NEWS_AUTHOR],
    section: cmsArticle?.category ?? staticArticle?.category,
    tags: staticArticle ? [staticArticle.sector, staticArticle.category] : undefined,
    locale,
  });
}

export function buildArticleSchema(slug: string) {
  const article = getArticleBySlug(slug);
  return article ? buildArticleGraphSchema(article) : null;
}

export { MEDIA_BREADCRUMB };

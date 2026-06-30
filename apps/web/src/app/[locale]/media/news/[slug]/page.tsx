import type { Metadata } from "next";

import { LOCALES } from "@mapna/config/i18n";

import { JsonLd } from "@/components/seo/JsonLd";
import { ensureRequestLocale } from "@/lib/i18n/request-locale";
import { resolveNewsFeaturedImageUrl } from "@/lib/cms/media";
import { getArticleBySlug, NEWS_ARTICLES, newsImageUrl } from "@/lib/content/media/news";
import { getNewsArticleBySlug } from "@/lib/cms/payload";
import { generateMetadata as resolveMetadata, buildArticleSchema } from "./index";
import { NewsArticleDetail } from "./_components/NewsArticleDetail";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    NEWS_ARTICLES.map((article) => ({ locale, slug: article.slug })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, locale: rawLocale } = await params;
  const locale = ensureRequestLocale(rawLocale);
  return resolveMetadata(slug, locale);
}

export default async function NewsArticlePage({ params }: PageProps) {
  const { slug, locale: rawLocale } = await params;
  const locale = ensureRequestLocale(rawLocale);
  const article = getArticleBySlug(slug);
  const cmsArticle = await getNewsArticleBySlug(slug, locale);
  const articleSchema = buildArticleSchema(slug);
  const heroImageUrl = cmsArticle
    ? resolveNewsFeaturedImageUrl(cmsArticle, 1920, 720)
    : article
      ? newsImageUrl(article.imageSeed, 1920, 720)
      : undefined;

  return (
    <>
      {articleSchema ? <JsonLd data={articleSchema} /> : null}
      <NewsArticleDetail slug={slug} heroImageUrl={heroImageUrl} />
    </>
  );
}

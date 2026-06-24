import type { Metadata } from "next";

import { LOCALES, type Locale } from "@mapna/config/i18n";

import { JsonLd } from "@/components/seo/JsonLd";
import { resolveNewsFeaturedImageUrl } from "@/lib/cms/media";
import { getArticleBySlug, newsImageUrl, NEWS_ARTICLES } from "@/lib/content/media/news";
import { getNewsArticleBySlug } from "@/lib/cms/payload";
import { buildArticleGraphSchema, buildPageMetadata, NEWS_AUTHOR } from "@/lib/seo/metadata";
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
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  const article = getArticleBySlug(slug);

  if (!article) {
    return buildPageMetadata({
      title: "News",
      description: "News article — MAPNA Group",
      path: "/media/news",
      locale,
    });
  }

  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/media/news/${article.slug}`,
    type: "article",
    publishedTime: `${article.publishedAt}T12:00:00.000Z`,
    authors: [NEWS_AUTHOR],
    section: article.category,
    tags: [article.sector, article.category],
    locale,
  });
}

export default async function NewsArticlePage({ params }: PageProps) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  const article = getArticleBySlug(slug);
  const cmsArticle = await getNewsArticleBySlug(slug, locale);
  const articleSchema = article ? buildArticleGraphSchema(article) : null;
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

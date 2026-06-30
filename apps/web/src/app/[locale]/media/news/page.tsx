import { Suspense } from "react";
import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/JsonLd";
import { ensureRequestLocale } from "@/lib/i18n/request-locale";
import { buildNewsImageBySlug, resolveNewsFeaturedImageUrl } from "@/lib/cms/media";
import { getFeaturedArticle, newsImageUrl } from "@/lib/content/media/news";
import { getPublishedNewsArticles } from "@/lib/cms/payload";
import { NewsFeaturedSpotlight } from "./_components/NewsFeaturedSpotlight";
import { NewsFeedSection } from "./_components/NewsFeedSection";
import { NewsHeroSection } from "./_components/NewsHeroSection";
import { NewsLatestTicker } from "./_components/NewsLatestTicker";
import { NewsMilestoneTimeline } from "./_components/NewsMilestoneTimeline";
import { generateMetadata as resolveMetadata, pageSchema } from "./index";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = ensureRequestLocale((await params).locale);
  return resolveMetadata(locale);
}

export default async function NewsPage({ params }: PageProps) {
  const locale = ensureRequestLocale((await params).locale);
  const cmsNews = await getPublishedNewsArticles(locale);
  const featuredArticle = getFeaturedArticle();
  const featuredCms = cmsNews.find((article) => article.slug === featuredArticle.slug);
  const featuredImageUrl = featuredCms
    ? resolveNewsFeaturedImageUrl(featuredCms, 1200, 800)
    : newsImageUrl(featuredArticle.imageSeed, 1200, 800);
  const heroImageUrl = featuredCms
    ? resolveNewsFeaturedImageUrl(featuredCms, 1920, 1080)
    : newsImageUrl(featuredArticle.imageSeed, 1920, 1080);
  const feedImageBySlug = buildNewsImageBySlug(cmsNews, 640, 360);

  return (
    <>
      <JsonLd data={pageSchema} />
      <NewsHeroSection heroImageUrl={heroImageUrl} />
      <NewsFeaturedSpotlight imageUrl={featuredImageUrl} />
      <NewsFeedSection imageBySlug={feedImageBySlug} />
      <NewsMilestoneTimeline />
      <Suspense fallback={null}>
        <NewsLatestTicker />
      </Suspense>
    </>
  );
}

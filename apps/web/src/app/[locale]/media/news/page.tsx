import { Suspense } from "react";
import type { Metadata } from "next";

import type { Locale } from "@mapna/config/i18n";

import { JsonLd } from "@/components/seo/JsonLd";
import { buildNewsImageBySlug, resolveNewsFeaturedImageUrl } from "@/lib/cms/media";
import { getFeaturedArticle, newsImageUrl } from "@/lib/content/media/news";
import { getPublishedNewsArticles } from "@/lib/cms/payload";
import {
  buildPageGraphSchema,
  buildPageMetadata,
  MEDIA_BREADCRUMB,
} from "@/lib/seo/metadata";
import { NewsFeaturedSpotlight } from "./_components/NewsFeaturedSpotlight";
import { NewsFeedSection } from "./_components/NewsFeedSection";
import { NewsHeroSection } from "./_components/NewsHeroSection";
import { NewsLatestTicker } from "./_components/NewsLatestTicker";
import { NewsMilestoneTimeline } from "./_components/NewsMilestoneTimeline";

const PATH = "/media/news";
const TITLE = "News";
const DESCRIPTION =
  "MAPNA Group news — operational milestones, commissioning, strategic partnerships, and technology leadership across power, water, oil & gas, and rail.";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  return buildPageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    locale,
  });
}

const pageSchema = buildPageGraphSchema(TITLE, DESCRIPTION, PATH, [
  { name: "Home", path: "/" },
  MEDIA_BREADCRUMB,
]);

export default async function NewsPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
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

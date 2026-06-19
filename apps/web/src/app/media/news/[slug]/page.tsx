import type { Metadata } from "next";

import { NewsArticleDetail } from "@/components/news/NewsArticleDetail";
import { ScrollToTop } from "@/components/ScrollToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { StickyNav } from "@/components/StickyNav";
import { getArticleBySlug, NEWS_ARTICLES } from "@/lib/newsContent";
import { buildArticleGraphSchema, buildPageMetadata, NEWS_AUTHOR } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return NEWS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return buildPageMetadata({
      title: "News",
      description: "News article — MAPNA Group",
      path: "/media/news",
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
  });
}

export default async function NewsArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  const articleSchema = article ? buildArticleGraphSchema(article) : null;

  return (
    <>
      {articleSchema ? <JsonLd data={articleSchema} /> : null}
      <StickyNav />
      <main id="main-content" className="text-text-on-light">
        <NewsArticleDetail slug={slug} />
      </main>
      <SiteFooter />
      <ScrollToTop />
    </>
  );
}

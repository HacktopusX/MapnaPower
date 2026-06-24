import type { MetadataRoute } from "next";

import { NEWS_ARTICLES } from "@/lib/content/media/news";
import { getSiteUrl, SITEMAP_STATIC_PATHS } from "@/lib/seo/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();

  const staticEntries: MetadataRoute.Sitemap = SITEMAP_STATIC_PATHS.map((path) => ({
    url: new URL(path, base).toString(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));

  const newsEntries: MetadataRoute.Sitemap = NEWS_ARTICLES.map((article) => ({
    url: new URL(`/media/news/${article.slug}`, base).toString(),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...staticEntries, ...newsEntries];
}

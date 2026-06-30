import type { MetadataRoute } from "next";

import { LOCALES, localizePath } from "@mapna/config/i18n";

import { NEWS_ARTICLES } from "@/lib/content/media/news";
import { getSiteUrl, SITEMAP_STATIC_PATHS } from "@/lib/seo/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();

  const staticEntries: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    SITEMAP_STATIC_PATHS.map((path) => ({
      url: new URL(localizePath(path, locale), base).toString(),
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : 0.8,
    })),
  );

  const newsEntries: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    NEWS_ARTICLES.map((article) => ({
      url: new URL(localizePath(`/media/news/${article.slug}`, locale), base).toString(),
      changeFrequency: "weekly",
      priority: 0.6,
    })),
  );

  return [...staticEntries, ...newsEntries];
}

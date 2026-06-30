import type { Metadata } from "next";

import {
  DEFAULT_LOCALE,
  HREFLANG_BY_LOCALE,
  LOCALES,
  localizePath,
  openGraphLocale,
  type Locale,
} from "@mapna/config/i18n";

import type { NewsArticle } from "@/lib/content/media/news";
import { newsImageUrl } from "@/lib/content/media/news";

export const SITE_NAME = "MAPNA Group";
export const SITE_TAGLINE = "Engineering Progress";
export const DEFAULT_DESCRIPTION =
  "MAPNA Group — empowering tomorrow through cutting-edge technologies and advanced engineering solutions.";
export const NEWS_AUTHOR = "MAPNA Group Corporate Communications";

export function getSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return new URL(raw.endsWith("/") ? raw.slice(0, -1) : raw);
}

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalized, getSiteUrl()).toString();
}

type PageSeoInput = {
  title: string;
  description: string;
  path: string;
  locale?: Locale;
  type?: "website" | "article";
  noIndex?: boolean;
  /** Bypass the root layout title template (e.g. homepage). */
  absoluteTitle?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
};

export function buildPageMetadata({
  title,
  description,
  path,
  locale = DEFAULT_LOCALE,
  type = "website",
  noIndex,
  absoluteTitle,
  publishedTime,
  modifiedTime,
  authors,
  section,
  tags,
}: PageSeoInput): Metadata {
  const canonicalPath = localizePath(path, locale);
  const canonical = absoluteUrl(canonicalPath);
  const languages = Object.fromEntries(
    LOCALES.map((entry) => [HREFLANG_BY_LOCALE[entry], absoluteUrl(localizePath(path, entry))]),
  );

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type,
      locale: openGraphLocale(locale),
      ...(type === "article" && publishedTime
        ? {
            publishedTime,
            modifiedTime: modifiedTime ?? publishedTime,
            authors,
            section,
            tags,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

export type BreadcrumbItem = {
  name: string;
  path: string;
};

function buildOrganizationNode() {
  return {
    "@type": "Organization",
    name: SITE_NAME,
    url: getSiteUrl().toString(),
    slogan: SITE_TAGLINE,
    description: DEFAULT_DESCRIPTION,
  };
}

function buildWebSiteNode() {
  return {
    "@type": "WebSite",
    name: SITE_NAME,
    url: getSiteUrl().toString(),
    description: DEFAULT_DESCRIPTION,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
    },
  };
}

export function buildSiteGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [buildOrganizationNode(), buildWebSiteNode()],
  };
}

function buildWebPageSchema(name: string, description: string, path: string) {
  return {
    "@type": "WebPage",
    name,
    description,
    url: absoluteUrl(path),
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: getSiteUrl().toString(),
    },
  };
}

function buildBreadcrumbSchema(crumbs: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function buildPageGraphSchema(
  pageName: string,
  description: string,
  path: string,
  breadcrumbs: BreadcrumbItem[],
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebPageSchema(pageName, description, path),
      buildBreadcrumbSchema(breadcrumbs),
    ],
  };
}

export const COMPANY_BREADCRUMB: BreadcrumbItem = {
  name: "Company",
  path: "/company/about",
};

export const MEDIA_BREADCRUMB: BreadcrumbItem = {
  name: "Media",
  path: "/media/news",
};

export function buildArticleGraphSchema(article: NewsArticle) {
  const path = `/media/news/${article.slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NewsArticle",
        headline: article.title,
        description: article.excerpt,
        image: [newsImageUrl(article.imageSeed, 1200, 630)],
        datePublished: article.publishedAt,
        dateModified: article.publishedAt,
        author: {
          "@type": "Organization",
          name: NEWS_AUTHOR,
          url: getSiteUrl().toString(),
        },
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          url: getSiteUrl().toString(),
        },
        articleSection: article.category,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": absoluteUrl(path),
        },
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        MEDIA_BREADCRUMB,
        { name: article.title, path },
      ]),
    ],
  };
}

/** Static public routes included in sitemap.xml */
export const SITEMAP_STATIC_PATHS = [
  "/",
  "/company/about",
  "/company/structure",
  "/company/management",
  "/company/rd",
  "/company/awards",
  "/media/news",
  "/shareholders",
  "/shareholders/stock",
  "/shareholders/reports",
  "/shareholders/governance",
  "/shareholders/annual-reports",
  "/shareholders/quarterly-reports",
  "/shareholders/presentations",
  "/shareholders/agm",
  "/shareholders/calendar",
  "/shareholders/contact",
] as const;

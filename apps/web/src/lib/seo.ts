import type { Metadata } from "next";

export const SITE_NAME = "MAPNA Group";
export const SITE_TAGLINE = "Engineering Progress";
export const DEFAULT_DESCRIPTION =
  "MAPNA Group — empowering tomorrow through cutting-edge technologies and advanced engineering solutions.";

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
  type?: "website" | "article";
  noIndex?: boolean;
  /** Bypass the root layout title template (e.g. homepage). */
  absoluteTitle?: boolean;
};

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
  noIndex,
  absoluteTitle,
}: PageSeoInput): Metadata {
  const canonical = absoluteUrl(path);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type,
      locale: "en_US",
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

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: getSiteUrl().toString(),
    slogan: SITE_TAGLINE,
    description: DEFAULT_DESCRIPTION,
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

/** Static public routes included in sitemap.xml */
export const SITEMAP_STATIC_PATHS = [
  "/",
  "/company/about",
  "/company/structure",
  "/company/management",
  "/company/rd",
  "/company/awards",
  "/media/news",
] as const;

import { cache } from "react";
import { cacheLife, cacheTag, unstable_noStore as noStore } from "next/cache";
import { draftMode } from "next/headers";

import { CMS_TAGS } from "@mapna/config/cms-cache-tags";
import type { Locale } from "@mapna/config/i18n";

import { cmsLocaleParams } from "./locale-params";
import type { CmsNews, CmsPage, CmsPublication } from "./types";
import { cmsFetch, cmsFetchOrNull } from "./fetch";

const PAYLOAD_URL = process.env.PAYLOAD_URL ?? "http://localhost:3001";
const PAYLOAD_SECRET = process.env.PAYLOAD_SECRET;

export type { CmsMedia, CmsNews, CmsPage, CmsPublication } from "./types";
export { picsumUrl } from "../assets/images";
export { resolveMediaUrl } from "./media";

async function fetchPublishedHomePage(locale: Locale): Promise<CmsPage | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(CMS_TAGS.page("home"), CMS_TAGS.page("home", locale));

  const params = cmsLocaleParams(locale, {
    "where[slug][equals]": "home",
    depth: "2",
    limit: "1",
  });

  const res = await cmsFetchOrNull(`${PAYLOAD_URL}/api/pages?${params}`);

  if (!res?.ok) {
    if (res) {
      console.warn(`[cms] Failed to load homepage: ${res.status} ${res.statusText}`);
    }
    return null;
  }

  const json = (await res.json()) as { docs?: CmsPage[] };
  return json.docs?.[0] ?? null;
}

async function fetchDraftHomePage(locale: Locale): Promise<CmsPage | null> {
  noStore();

  if (!PAYLOAD_SECRET) {
    console.warn("[cms] PAYLOAD_SECRET is not set — draft preview unavailable.");
    return null;
  }

  const params = new URLSearchParams({
    slug: "home",
    secret: PAYLOAD_SECRET,
    locale,
  });

  const res = await cmsFetch(`${PAYLOAD_URL}/api/preview/page?${params}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    console.warn(`[cms] Draft preview failed: ${res.status} ${res.statusText}`);
    return null;
  }

  const json = (await res.json()) as { doc?: CmsPage | null };
  return json.doc ?? null;
}

async function resolveHomePage(locale: Locale): Promise<CmsPage | null> {
  const { isEnabled } = await draftMode();

  try {
    if (isEnabled) {
      return await fetchDraftHomePage(locale);
    }
    return await fetchPublishedHomePage(locale);
  } catch (error) {
    console.warn("[cms] Homepage fetch error:", error);
    return null;
  }
}

export const getHomePage = cache(resolveHomePage);

export const MAX_BREAKING_NEWS_ON_TOAST = 3;

async function fetchBreakingNewsToasts(locale: Locale): Promise<CmsNews[]> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 60, expire: 300 });
  cacheTag(CMS_TAGS.newsBreaking(), CMS_TAGS.newsBreaking(locale));

  const params = cmsLocaleParams(locale, {
    "where[breakingNewsOnToast][equals]": "true",
    "where[status][equals]": "published",
    sort: "-publishedAt",
    depth: "1",
    limit: String(MAX_BREAKING_NEWS_ON_TOAST),
  });

  try {
    const res = await cmsFetchOrNull(`${PAYLOAD_URL}/api/news?${params}`);

    if (res?.ok) {
      const json = (await res.json()) as { docs?: CmsNews[] };
      return json.docs ?? [];
    }

    if (res) {
      console.warn(`[cms] Failed to load breaking news toast: ${res.status} ${res.statusText}`);
    }
    return [];
  } catch (error) {
    console.warn("[cms] Breaking news toast fetch error:", error);
    return [];
  }
}

export const getBreakingNewsToasts = cache(fetchBreakingNewsToasts);

async function fetchNewsArticleBySlug(slug: string, locale: Locale): Promise<CmsNews | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag(CMS_TAGS.news(), CMS_TAGS.news(locale), CMS_TAGS.newsSlug(slug), CMS_TAGS.newsSlug(slug, locale));

  const params = cmsLocaleParams(locale, {
    "where[slug][equals]": slug,
    "where[status][equals]": "published",
    depth: "1",
    limit: "1",
  });

  try {
    const res = await cmsFetchOrNull(`${PAYLOAD_URL}/api/news?${params}`);

    if (!res?.ok) {
      if (res) {
        console.warn(`[cms] Failed to load news article: ${res.status} ${res.statusText}`);
      }
      return null;
    }

    const json = (await res.json()) as { docs?: CmsNews[] };
    return json.docs?.[0] ?? null;
  } catch (error) {
    console.warn("[cms] News article fetch error:", error);
    return null;
  }
}

export const getNewsArticleBySlug = cache(fetchNewsArticleBySlug);

async function fetchPublishedNewsArticles(locale: Locale): Promise<CmsNews[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(CMS_TAGS.newsList(), CMS_TAGS.newsList(locale), CMS_TAGS.news(), CMS_TAGS.news(locale));

  const params = cmsLocaleParams(locale, {
    "where[status][equals]": "published",
    sort: "-publishedAt",
    depth: "1",
    limit: "100",
  });

  try {
    const res = await cmsFetchOrNull(`${PAYLOAD_URL}/api/news?${params}`);

    if (!res?.ok) {
      if (res) {
        console.warn(`[cms] Failed to load news articles: ${res.status} ${res.statusText}`);
      }
      return [];
    }

    const json = (await res.json()) as { docs?: CmsNews[] };
    return json.docs ?? [];
  } catch (error) {
    console.warn("[cms] News articles fetch error:", error);
    return [];
  }
}

export const getPublishedNewsArticles = cache(fetchPublishedNewsArticles);

async function fetchPublishedPublications(locale: Locale): Promise<CmsPublication[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(
    CMS_TAGS.publicationsList(),
    CMS_TAGS.publicationsList(locale),
    CMS_TAGS.publications(),
    CMS_TAGS.publications(locale),
  );

  const params = cmsLocaleParams(locale, {
    "where[status][equals]": "published",
    sort: "-publishedAt",
    depth: "1",
    limit: "100",
  });

  try {
    const res = await cmsFetchOrNull(`${PAYLOAD_URL}/api/publications?${params}`);

    if (!res?.ok) {
      if (res) {
        console.warn(`[cms] Failed to load publications: ${res.status} ${res.statusText}`);
      }
      return [];
    }

    const json = (await res.json()) as { docs?: CmsPublication[] };
    return json.docs ?? [];
  } catch (error) {
    console.warn("[cms] Publications fetch error:", error);
    return [];
  }
}

export const getPublishedPublications = cache(fetchPublishedPublications);

async function fetchPublicationBySlug(slug: string, locale: Locale): Promise<CmsPublication | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(
    CMS_TAGS.publications(),
    CMS_TAGS.publications(locale),
    CMS_TAGS.publicationSlug(slug),
    CMS_TAGS.publicationSlug(slug, locale),
  );

  const params = cmsLocaleParams(locale, {
    "where[slug][equals]": slug,
    "where[status][equals]": "published",
    depth: "1",
    limit: "1",
  });

  try {
    const res = await cmsFetchOrNull(`${PAYLOAD_URL}/api/publications?${params}`);

    if (!res?.ok) {
      if (res) {
        console.warn(`[cms] Failed to load publication: ${res.status} ${res.statusText}`);
      }
      return null;
    }

    const json = (await res.json()) as { docs?: CmsPublication[] };
    return json.docs?.[0] ?? null;
  } catch (error) {
    console.warn("[cms] Publication fetch error:", error);
    return null;
  }
}

export const getPublicationBySlug = cache(fetchPublicationBySlug);

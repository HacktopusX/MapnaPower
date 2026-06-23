import { unstable_noStore as noStore } from "next/cache";
import { draftMode } from "next/headers";

import type { CmsNews, CmsPage, CmsPublication } from "./cms-types";
import { cmsFetch } from "./cms-fetch";

const PAYLOAD_URL = process.env.PAYLOAD_URL ?? "http://localhost:3001";
const PAYLOAD_SECRET = process.env.PAYLOAD_SECRET;

export type { CmsMedia, CmsNews, CmsPage, CmsPublication } from "./cms-types";
export { picsumUrl } from "./images";
export { resolveMediaUrl } from "./cms-media";

async function fetchPublishedHomePage(): Promise<CmsPage | null> {
  const params = new URLSearchParams({
    "where[slug][equals]": "home",
    depth: "2",
    limit: "1",
  });

  const res = await cmsFetch(`${PAYLOAD_URL}/api/pages?${params}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    console.warn(`[cms] Failed to load homepage: ${res.status} ${res.statusText}`);
    return null;
  }

  const json = (await res.json()) as { docs?: CmsPage[] };
  return json.docs?.[0] ?? null;
}

async function fetchDraftHomePage(): Promise<CmsPage | null> {
  if (!PAYLOAD_SECRET) {
    console.warn("[cms] PAYLOAD_SECRET is not set — draft preview unavailable.");
    return null;
  }

  const params = new URLSearchParams({
    slug: "home",
    secret: PAYLOAD_SECRET,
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

export async function getHomePage(): Promise<CmsPage | null> {
  noStore();
  const { isEnabled } = await draftMode();

  try {
    if (isEnabled) {
      return await fetchDraftHomePage();
    }
    return await fetchPublishedHomePage();
  } catch (error) {
    console.warn("[cms] Homepage fetch error:", error);
    return null;
  }
}

export const MAX_BREAKING_NEWS_ON_TOAST = 3;

export async function getBreakingNewsToasts(): Promise<CmsNews[]> {
  noStore();

  const params = new URLSearchParams({
    "where[breakingNewsOnToast][equals]": "true",
    "where[status][equals]": "published",
    sort: "-publishedAt",
    depth: "1",
    limit: String(MAX_BREAKING_NEWS_ON_TOAST),
  });

  try {
    const res = await cmsFetch(`${PAYLOAD_URL}/api/news?${params}`, {
      cache: "no-store",
    });

    if (res.ok) {
      const json = (await res.json()) as { docs?: CmsNews[] };
      return json.docs ?? [];
    }

    console.warn(`[cms] Failed to load breaking news toast: ${res.status} ${res.statusText}`);
    return [];
  } catch (error) {
    console.warn("[cms] Breaking news toast fetch error:", error);
    return [];
  }
}

export async function getNewsArticleBySlug(slug: string): Promise<CmsNews | null> {
  noStore();

  const params = new URLSearchParams({
    "where[slug][equals]": slug,
    "where[status][equals]": "published",
    depth: "1",
    limit: "1",
  });

  try {
    const res = await cmsFetch(`${PAYLOAD_URL}/api/news?${params}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      console.warn(`[cms] Failed to load news article: ${res.status} ${res.statusText}`);
      return null;
    }

    const json = (await res.json()) as { docs?: CmsNews[] };
    return json.docs?.[0] ?? null;
  } catch (error) {
    console.warn("[cms] News article fetch error:", error);
    return null;
  }
}

export async function getPublishedNewsArticles(): Promise<CmsNews[]> {
  noStore();

  const params = new URLSearchParams({
    "where[status][equals]": "published",
    sort: "-publishedAt",
    depth: "1",
    limit: "100",
  });

  try {
    const res = await cmsFetch(`${PAYLOAD_URL}/api/news?${params}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      console.warn(`[cms] Failed to load news articles: ${res.status} ${res.statusText}`);
      return [];
    }

    const json = (await res.json()) as { docs?: CmsNews[] };
    return json.docs ?? [];
  } catch (error) {
    console.warn("[cms] News articles fetch error:", error);
    return [];
  }
}

export async function getPublishedPublications(): Promise<CmsPublication[]> {
  noStore();

  const params = new URLSearchParams({
    "where[status][equals]": "published",
    sort: "-publishedAt",
    depth: "1",
    limit: "100",
  });

  try {
    const res = await cmsFetch(`${PAYLOAD_URL}/api/publications?${params}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      console.warn(`[cms] Failed to load publications: ${res.status} ${res.statusText}`);
      return [];
    }

    const json = (await res.json()) as { docs?: CmsPublication[] };
    return json.docs ?? [];
  } catch (error) {
    console.warn("[cms] Publications fetch error:", error);
    return [];
  }
}

export async function getPublicationBySlug(slug: string): Promise<CmsPublication | null> {
  noStore();

  const params = new URLSearchParams({
    "where[slug][equals]": slug,
    "where[status][equals]": "published",
    depth: "1",
    limit: "1",
  });

  try {
    const res = await cmsFetch(`${PAYLOAD_URL}/api/publications?${params}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      console.warn(`[cms] Failed to load publication: ${res.status} ${res.statusText}`);
      return null;
    }

    const json = (await res.json()) as { docs?: CmsPublication[] };
    return json.docs?.[0] ?? null;
  } catch (error) {
    console.warn("[cms] Publication fetch error:", error);
    return null;
  }
}

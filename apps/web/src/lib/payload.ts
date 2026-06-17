import { draftMode } from "next/headers";

import type { CmsMedia, CmsPage } from "./cms-types";

const PAYLOAD_URL = process.env.PAYLOAD_URL ?? "http://localhost:3001";
const PAYLOAD_SECRET = process.env.PAYLOAD_SECRET;

export function resolveMediaUrl(
  media: CmsMedia | number | null | undefined,
): string | undefined {
  if (!media || typeof media === "number") return undefined;
  const url = media.url;
  if (!url) return undefined;
  if (url.startsWith("http")) return url;
  return `${PAYLOAD_URL.replace(/\/$/, "")}${url.startsWith("/") ? url : `/${url}`}`;
}

export function picsumUrl(seed: string, width: number, height: number): string {
  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}

async function fetchPublishedHomePage(): Promise<CmsPage | null> {
  const params = new URLSearchParams({
    "where[slug][equals]": "home",
    depth: "2",
    limit: "1",
  });

  const res = await fetch(`${PAYLOAD_URL}/api/pages?${params}`, {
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

  const res = await fetch(`${PAYLOAD_URL}/api/preview/page?${params}`, {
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

import { unstable_noStore as noStore } from "next/cache";
import { draftMode } from "next/headers";

import type { CmsPage } from "./cms-types";

const PAYLOAD_URL = process.env.PAYLOAD_URL ?? "http://localhost:3001";
const PAYLOAD_SECRET = process.env.PAYLOAD_SECRET;

export type { CmsMedia, CmsPage } from "./cms-types";
export { picsumUrl } from "./images";
export { resolveMediaUrl } from "./cms-media";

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

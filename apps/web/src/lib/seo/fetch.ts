import { cache } from "react";

import type { Locale } from "@mapna/config/i18n";

import { cmsFetchOrNull } from "@/lib/cms/fetch";
import { cmsLocaleParams } from "@/lib/cms/locale-params";
import { resolveCmsString } from "@/lib/cms/resolve-string";
import type { CmsPage } from "@/lib/cms/types";

const PAYLOAD_URL = process.env.PAYLOAD_URL ?? "http://localhost:3001";

export type PageSeoData = {
  title: string;
  description: string;
};

/**
 * Fetch SEO title + description for a route from the CMS Pages collection,
 * keyed by the public URL path (e.g. "/company/about").
 *
 * Falls back to `defaults` when no matching published CMS entry is found,
 * so every static page can declare its own copy while letting editors
 * override via Payload without a code deploy.
 */
async function resolveStaticPageSeo(
  path: string,
  locale: Locale,
  defaults: PageSeoData,
): Promise<PageSeoData> {
  const params = cmsLocaleParams(locale, {
    "where[path][equals]": path,
    "where[status][equals]": "published",
    depth: "0",
    limit: "1",
  });

  try {
    const res = await cmsFetchOrNull(`${PAYLOAD_URL}/api/pages?${params}`);
    if (res?.ok) {
      const json = (await res.json()) as { docs?: CmsPage[] };
      const doc = json.docs?.[0];
      if (doc) {
        return {
          title: doc.metaTitle?.trim() || resolveCmsString(doc.title, locale) || defaults.title,
          description: doc.metaDescription?.trim() || defaults.description,
        };
      }
    }
  } catch {
    // Network unavailable during build — return static defaults
  }

  return defaults;
}

export const fetchStaticPageSeo = cache(resolveStaticPageSeo);


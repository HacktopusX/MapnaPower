import { cache } from "react";
import { cacheLife, cacheTag } from "next/cache";

import { CMS_TAGS } from "@mapna/config/cms-cache-tags";
import type { Locale } from "@mapna/config/i18n";

import type { CmsMedia, CmsNavItem, CmsNavLink, CmsNavigation, CmsNavPageRef } from "../cms/types";
import { cmsFetchOrNull } from "../cms/fetch";
import { cmsLocaleParams } from "../cms/locale-params";
import { resolveMediaUrl } from "../cms/media";
import { DEFAULT_NAV_ITEMS, type FeaturedItem, type MegaMenuColumn, type NavItem, type NavLink } from "./config";
import { getLocalizedNavItems } from "./localized";
import { resolvePagePath } from "./page-path";

const PAYLOAD_URL = process.env.PAYLOAD_URL ?? "http://localhost:3001";

function slugifyNavKey(label: string): string {
  return label
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function isPopulatedPage(page: CmsNavLink["page"]): page is CmsNavPageRef {
  return typeof page === "object" && page !== null && "title" in page;
}

function resolveNavLink(link: CmsNavLink): NavLink | null {
  if (link.linkType === "page" && isPopulatedPage(link.page)) {
    const page = link.page;
    const href = resolvePagePath(page);
    const label = link.label?.trim() || page.title;
    if (!label || !href) return null;
    return { label, href };
  }

  const href = link.href?.trim();
  if (!href) return null;

  return {
    label: link.label?.trim() || href,
    href,
  };
}

function resolveFeaturedImage(
  image: CmsMedia | string | null | undefined,
  imageUrl: string | null | undefined,
): string | null {
  if (imageUrl?.trim()) return imageUrl.trim();
  if (typeof image === "object" && image?.url) {
    return resolveMediaUrl(image) ?? null;
  }
  return null;
}

function transformColumn(column: NonNullable<NonNullable<CmsNavItem & { type: "mega" }>["columns"]>[number]): MegaMenuColumn {
  const sections =
    column.sections?.map((section) => ({
      title: section.title,
      links: (section.links ?? [])
        .map((link) => resolveNavLink(link))
        .filter((link): link is NavLink => link !== null),
    })) ?? [];

  const featured: FeaturedItem[] | undefined = column.featured
    ?.map((item) => {
      const image = resolveFeaturedImage(item.image, item.imageUrl);
      if (!image) return null;
      return {
        title: item.title,
        href: item.href,
        image,
        imageAlt: item.imageAlt?.trim() || item.title,
      };
    })
    .filter((item): item is FeaturedItem => item !== null);

  const imageLinks = (column.image?.links ?? [])
    .map((link) => resolveNavLink(link))
    .filter((link): link is NavLink => link !== null);

  const imageSrc = column.image
    ? resolveFeaturedImage(column.image.media, column.image.imageUrl)
    : null;

  const image =
    imageSrc && imageLinks.length > 0
      ? {
          src: imageSrc,
          alt: column.image?.alt?.trim() || "Navigation",
          links: imageLinks,
        }
      : undefined;

  return {
    sections,
    featured: featured?.length ? featured : undefined,
    image,
  };
}

function transformNavItem(item: CmsNavItem, index: number): NavItem | null {
  const id = item.navKey?.trim() || slugifyNavKey(item.label) || `nav-item-${index}`;

  if (item.type === "link") {
    const resolved = resolveNavLink(item);
    if (!resolved) return null;
    return {
      id,
      label: item.label,
      type: "link",
      href: resolved.href,
    };
  }

  const columns = (item.columns ?? []).map(transformColumn).filter((column) => {
    const hasLinks = column.sections.some((section) => section.links.length > 0);
    const hasFeatured = Boolean(column.featured?.length);
    const hasImage = Boolean(column.image);
    return hasLinks || hasFeatured || hasImage;
  });

  if (columns.length === 0) return null;

  return {
    id,
    label: item.label,
    type: "mega",
    columns,
  };
}

export function transformNavigation(navigation: CmsNavigation | null | undefined): NavItem[] {
  const items = navigation?.items ?? [];
  const transformed = items
    .map((item, index) => transformNavItem(item, index))
    .filter((item): item is NavItem => item !== null);

  return transformed.length > 0 ? transformed : getLocalizedNavItems("en");
}

async function fetchNavigationFromCms(locale: Locale): Promise<CmsNavigation | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(CMS_TAGS.navigation(), CMS_TAGS.navigation(locale));

  const params = cmsLocaleParams(locale, { depth: "2" });

  const res = await cmsFetchOrNull(`${PAYLOAD_URL}/api/globals/navigation?${params}`);

  if (!res?.ok) {
    if (res) {
      console.warn(`[cms] Failed to load navigation: ${res.status} ${res.statusText}`);
    }
    return null;
  }

  return (await res.json()) as CmsNavigation;
}

async function resolveNavigationItems(locale: Locale): Promise<NavItem[]> {
  if (locale === "fa") {
    return getLocalizedNavItems("fa");
  }

  try {
    const navigation = await fetchNavigationFromCms(locale);
    return transformNavigation(navigation);
  } catch (error) {
    console.warn("[cms] Navigation fetch error:", error);
    return getLocalizedNavItems(locale);
  }
}

export const getNavigationItems = cache(resolveNavigationItems);

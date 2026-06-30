import { cache } from "react";

import type { Locale } from "@mapna/config/i18n";

import type { CmsMedia, CmsNavItem, CmsNavLink, CmsNavigation, CmsNavPageRef } from "../cms/types";
import { cmsFetchOrNull } from "../cms/fetch";
import { cmsLocaleParams } from "../cms/locale-params";
import { resolveMediaUrl } from "../cms/media";
import { resolveCmsString, type LocalizedValue } from "../cms/resolve-string";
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
    const label = resolveCmsString(link.label) || resolveCmsString(page.title);
    if (!label || !href) return null;
    return { label, href };
  }

  const href = resolveCmsString(link.href);
  if (!href) return null;

  return {
    label: resolveCmsString(link.label) || href,
    href,
  };
}

function resolveFeaturedImage(
  image: CmsMedia | string | null | undefined,
  imageUrl: LocalizedValue | string | null | undefined,
): string | null {
  const resolvedUrl = resolveCmsString(imageUrl);
  if (resolvedUrl) return resolvedUrl;
  if (typeof image === "object" && image?.url) {
    return resolveMediaUrl(image) ?? null;
  }
  return null;
}

function transformColumn(column: NonNullable<NonNullable<CmsNavItem & { type: "mega" }>["columns"]>[number]): MegaMenuColumn {
  const sections =
    column.sections?.map((section) => ({
      title: resolveCmsString(section.title),
      links: (section.links ?? [])
        .map((link) => resolveNavLink(link))
        .filter((link): link is NavLink => link !== null),
    })) ?? [];

  const featured: FeaturedItem[] | undefined = column.featured
    ?.map((item) => {
      const image = resolveFeaturedImage(item.image, item.imageUrl);
      if (!image) return null;
      return {
        title: resolveCmsString(item.title),
        href: resolveCmsString(item.href),
        image,
        imageAlt: resolveCmsString(item.imageAlt) || resolveCmsString(item.title),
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
          alt: resolveCmsString(column.image?.alt) || "Navigation",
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
  const label = resolveCmsString(item.label);
  const id = item.navKey?.trim() || slugifyNavKey(label) || `nav-item-${index}`;

  if (item.type === "link") {
    const resolved = resolveNavLink(item);
    if (!resolved) return null;
    return {
      id,
      label: label || resolved.label,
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

  const overviewLink =
    item.linkType === "page" && isPopulatedPage(item.page)
      ? resolvePagePath(item.page)
      : resolveCmsString(item.href) || undefined;

  return {
    id,
    label: label || id,
    type: "mega",
    href: overviewLink,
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


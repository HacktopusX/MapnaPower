import { formatAdminURL } from "payload/shared";

import { MAPNA_NAV_SECTIONS, MAPNA_NAV_TOP, type NavItemDef } from "./config";
import type { MapnaNavLink, MapnaNavModel, MapnaNavSection } from "./types";

type VisibleEntities = {
  collections: string[];
  globals: string[];
};

function resolveItem(
  item: NavItemDef,
  adminRoute: string,
  visible: VisibleEntities,
  userRoles?: string[] | null,
): MapnaNavLink | null {
  switch (item.kind) {
    case "dashboard":
      return {
        id: item.id,
        label: item.label,
        href: formatAdminURL({ adminRoute, path: "" }),
        match: "exact",
      };

    case "view": {
      // Custom views (e.g. /analytics) may not pass req.user.roles into Nav — only
      // filter server-side when roles are available; MapnaNavBody enforces client-side.
      if (item.roles?.length && userRoles?.length) {
        const allowed = userRoles.some((role) => item.roles?.includes(role));
        if (!allowed) return null;
      }

      return {
        id: item.id,
        label: item.label,
        href: formatAdminURL({ adminRoute, path: item.path as `/${string}` }),
        match: "exact",
        roles: item.roles,
      };
    }

    case "collection":
      if (!visible.collections.includes(item.slug)) return null;
      return {
        id: item.id,
        label: item.label,
        href: formatAdminURL({ adminRoute, path: `/collections/${item.slug}` }),
      };

    case "global":
      if (!visible.globals.includes(item.slug)) return null;
      return {
        id: item.id,
        label: item.label,
        href: formatAdminURL({ adminRoute, path: `/globals/${item.slug}` }),
      };

    case "external":
      if (!item.href) return null;
      return {
        id: item.id,
        label: item.label,
        href: item.href,
        external: true,
      };

    case "placeholder":
      return {
        id: item.id,
        label: item.label,
        href: "#",
        disabled: true,
        badge: item.badge,
      };

    default:
      return null;
  }
}

function resolveSection(
  section: (typeof MAPNA_NAV_SECTIONS)[number],
  adminRoute: string,
  visible: VisibleEntities,
  userRoles?: string[] | null,
): MapnaNavSection | null {
  const items = section.items
    .map((item) => resolveItem(item, adminRoute, visible, userRoles))
    .filter((item): item is MapnaNavLink => item !== null);

  if (items.length === 0) return null;

  return {
    id: section.id,
    label: section.label,
    collapsible: section.collapsible ?? false,
    defaultOpen: section.defaultOpen ?? true,
    items,
  };
}

export function buildMapnaNavModel(
  adminRoute: string,
  visibleEntities: VisibleEntities,
  userRoles?: string[] | null,
): MapnaNavModel {
  const visible = {
    collections: visibleEntities.collections ?? [],
    globals: visibleEntities.globals ?? [],
  };

  const topLinks = MAPNA_NAV_TOP.map((item) =>
    resolveItem(item, adminRoute, visible, userRoles),
  ).filter((item): item is MapnaNavLink => item !== null);

  const sections = MAPNA_NAV_SECTIONS.map((section) =>
    resolveSection(section, adminRoute, visible, userRoles),
  ).filter((section): section is MapnaNavSection => section !== null);

  return { topLinks, sections };
}

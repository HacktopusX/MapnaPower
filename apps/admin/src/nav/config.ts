/**
 * MAPNA admin sidebar — edit this file for full control over structure, labels, and order.
 * Collection/global items are filtered at runtime by Payload permissions (visibleEntities).
 */

export type NavItemDef =
  | { kind: "dashboard"; id: string; label: string }
  | { kind: "view"; id: string; label: string; path: string; roles?: string[] }
  | { kind: "collection"; id: string; label: string; slug: string }
  | { kind: "global"; id: string; label: string; slug: string }
  | { kind: "external"; id: string; label: string; href: string }
  | { kind: "placeholder"; id: string; label: string; badge?: string };

export type NavSectionDef = {
  id: string;
  label: string;
  collapsible?: boolean;
  defaultOpen?: boolean;
  items: NavItemDef[];
};

/** Links rendered above grouped sections (e.g. Dashboard). */
export const MAPNA_NAV_TOP: NavItemDef[] = [
  { kind: "dashboard", id: "dashboard", label: "Dashboard" },
];

/** Grouped navigation — reorder sections or items freely. */
export const MAPNA_NAV_SECTIONS: NavSectionDef[] = [
  {
    id: "content",
    label: "Content",
    defaultOpen: true,
    items: [
      { kind: "global", id: "navigation", label: "Navigation", slug: "navigation" },
      { kind: "collection", id: "pages", label: "Pages", slug: "pages" },
      { kind: "collection", id: "news", label: "News", slug: "news" },
      { kind: "collection", id: "publications", label: "Publications", slug: "publications" },
      {
        kind: "collection",
        id: "shareholder-reports",
        label: "Shareholder Reports",
        slug: "shareholder-reports",
      },
      { kind: "collection", id: "media", label: "Media", slug: "media" },
    ],
  },
  {
    id: "administration",
    label: "Administration",
    defaultOpen: true,
    items: [{ kind: "collection", id: "users", label: "Users", slug: "users" }],
  },
  {
    id: "tools",
    label: "Tools",
    collapsible: true,
    defaultOpen: true,
    items: [
      {
        kind: "view",
        id: "analytics",
        label: "Analytics",
        path: "/analytics",
        roles: ["super_admin", "editor", "analyst"],
      },
    ],
  },
  {
    id: "coming-soon",
    label: "Coming soon",
    collapsible: true,
    defaultOpen: false,
    items: [
      { kind: "placeholder", id: "slides", label: "Slides" },
      { kind: "placeholder", id: "forms", label: "Forms" },
      { kind: "placeholder", id: "auctions", label: "Auctions" },
      { kind: "placeholder", id: "short-links", label: "Short Links" },
      { kind: "placeholder", id: "settings", label: "Settings" },
    ],
  },
];

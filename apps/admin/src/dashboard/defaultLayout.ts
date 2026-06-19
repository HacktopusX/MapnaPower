import type { PayloadRequest, WidgetInstance } from "payload";

type UserRole =
  | "super_admin"
  | "editor"
  | "analyst"
  | "auction_manager"
  | "viewer";

function hasRole(roles: string[] | null | undefined, role: UserRole): boolean {
  return roles?.includes(role) ?? false;
}

function editorLayout(): WidgetInstance[] {
  return [
    { widgetSlug: "content-stats", width: "full" },
    { widgetSlug: "recent-content", width: "medium" },
    { widgetSlug: "quick-actions", width: "small" },
    { widgetSlug: "forms-placeholder", width: "x-small" },
    { widgetSlug: "auctions-placeholder", width: "x-small" },
    { widgetSlug: "analytics-snapshot", width: "small" },
    { widgetSlug: "collections", width: "full" },
  ];
}

export function defaultDashboardLayout({ req }: { req: PayloadRequest }): WidgetInstance[] {
  const roles = req.user?.roles;

  if (hasRole(roles, "analyst")) {
    return [
      { widgetSlug: "analytics-snapshot", width: "medium" },
      { widgetSlug: "content-stats", width: "full" },
      { widgetSlug: "collections", width: "full" },
    ];
  }

  if (hasRole(roles, "auction_manager")) {
    return [
      { widgetSlug: "auctions-placeholder", width: "small" },
      { widgetSlug: "content-stats", width: "full" },
      { widgetSlug: "recent-content", width: "medium" },
      { widgetSlug: "collections", width: "full" },
    ];
  }

  if (hasRole(roles, "viewer")) {
    return [
      { widgetSlug: "content-stats", width: "full" },
      { widgetSlug: "collections", width: "full" },
    ];
  }

  if (hasRole(roles, "super_admin") || hasRole(roles, "editor")) {
    return editorLayout();
  }

  return editorLayout();
}

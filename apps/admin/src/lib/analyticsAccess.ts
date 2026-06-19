export type AnalyticsRole =
  | "super_admin"
  | "editor"
  | "analyst"
  | "auction_manager"
  | "viewer";

const ANALYTICS_ROLES: AnalyticsRole[] = ["super_admin", "editor", "analyst"];

export function canAccessAnalytics(roles: string[] | null | undefined): boolean {
  if (!roles?.length) return false;
  return roles.some((role) => ANALYTICS_ROLES.includes(role as AnalyticsRole));
}

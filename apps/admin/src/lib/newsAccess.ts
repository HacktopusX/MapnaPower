export type NewsEditorRole = "super_admin" | "editor" | "analyst" | "auction_manager" | "viewer";

const NEWS_EDITOR_ROLES: NewsEditorRole[] = [
  "super_admin",
  "editor",
  "analyst",
  "auction_manager",
  "viewer",
];

export function canAccessNews(roles: string[] | null | undefined): boolean {
  if (!roles?.length) return false;
  return roles.some((role) => NEWS_EDITOR_ROLES.includes(role as NewsEditorRole));
}

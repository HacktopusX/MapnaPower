export type PublicationsEditorRole =
  | "super_admin"
  | "editor"
  | "analyst"
  | "auction_manager"
  | "viewer";

const PUBLICATIONS_EDITOR_ROLES: PublicationsEditorRole[] = [
  "super_admin",
  "editor",
  "analyst",
  "auction_manager",
  "viewer",
];

export function canAccessPublications(roles: string[] | null | undefined): boolean {
  if (!roles?.length) return false;
  return roles.some((role) => PUBLICATIONS_EDITOR_ROLES.includes(role as PublicationsEditorRole));
}

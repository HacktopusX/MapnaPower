type AuthUser = Record<string, unknown> | null | undefined;

export function getMapnaUserDisplay(user: AuthUser) {
  const name =
    (user && typeof user === "object" && "name" in user && user.name) ||
    (user && typeof user === "object" && "email" in user && user.email) ||
    "Admin User";

  const email =
    user && typeof user === "object" && "email" in user
      ? String(user.email)
      : "admin@mapnagroup.com";

  const role =
    user &&
    typeof user === "object" &&
    "roles" in user &&
    Array.isArray(user.roles) &&
    user.roles.length > 0
      ? String(user.roles[0]).replace(/_/g, " ")
      : "super admin";

  return {
    name: String(name),
    email,
    role,
    initial: String(name).charAt(0).toUpperCase(),
  };
}

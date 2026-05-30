"use client";

import { useAuth } from "@payloadcms/ui";

export function MapnaNavUser() {
  const { user } = useAuth();

  const name =
    (user && typeof user === "object" && "name" in user && user.name) ||
    (user && typeof user === "object" && "email" in user && user.email) ||
    "Admin User";

  const email =
    user && typeof user === "object" && "email" in user
      ? String(user.email)
      : "admin@mapnagroup.com";

  const roles =
    user &&
    typeof user === "object" &&
    "roles" in user &&
    Array.isArray(user.roles) &&
    user.roles.length > 0
      ? String(user.roles[0])
      : "super_admin";

  const initial = String(name).charAt(0).toUpperCase();

  return (
    <div className="mapna-nav-user">
      <div className="mapna-nav-user__avatar" aria-hidden="true">
        {initial}
      </div>
      <div className="mapna-nav-user__meta">
        <p className="mapna-nav-user__name">{name}</p>
        <p className="mapna-nav-user__role">{roles}</p>
        <p className="mapna-nav-user__email">{email}</p>
      </div>
    </div>
  );
}

export default MapnaNavUser;

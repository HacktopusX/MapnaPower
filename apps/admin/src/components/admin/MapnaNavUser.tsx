"use client";

import { useAuth } from "@payloadcms/ui";

import MapnaLogoutButton from "@/components/auth/MapnaLogoutButton";
import { getMapnaUserDisplay } from "@/lib/mapnaUser";

export function MapnaNavUser() {
  const { user } = useAuth();
  const { name, email, role, initial } = getMapnaUserDisplay(user);

  return (
    <div className="mapna-nav-user">
      <div className="mapna-nav-user__identity">
        <div className="mapna-nav-user__avatar" aria-hidden="true">
          {initial}
        </div>
        <MapnaLogoutButton compact />
      </div>
      <div className="mapna-nav-user__meta">
        <p className="mapna-nav-user__name">{name}</p>
        <p className="mapna-nav-user__role">{role}</p>
        <p className="mapna-nav-user__email">{email}</p>
      </div>
    </div>
  );
}

export default MapnaNavUser;

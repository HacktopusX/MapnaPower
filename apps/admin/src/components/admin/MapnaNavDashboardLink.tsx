"use client";

import { Link } from "@payloadcms/ui";
import { useConfig } from "@payloadcms/ui";
import { usePathname } from "next/navigation";
import { formatAdminURL } from "payload/shared";

export function MapnaNavDashboardLink() {
  const pathname = usePathname();
  const {
    config: {
      routes: { admin: adminRoute },
    },
  } = useConfig();

  const href = formatAdminURL({ adminRoute, path: "" });
  const isActive = pathname === href || pathname === `${href}/`;

  return (
    <div className="mapna-nav-dashboard">
      <Link
        className={`mapna-nav-dashboard__link${isActive ? " mapna-nav-dashboard__link--active" : ""}`}
        href={href}
        prefetch={false}
      >
        {isActive && <span className="mapna-nav-dashboard__indicator" aria-hidden="true" />}
        Dashboard
      </Link>
    </div>
  );
}

export default MapnaNavDashboardLink;

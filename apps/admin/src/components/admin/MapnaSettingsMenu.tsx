"use client";

import { Link, PopupList, useConfig } from "@payloadcms/ui";
import { formatAdminURL } from "payload/shared";

/** Settings gear menu — rendered by MapnaNavControls, not a Payload settingsMenu slot. */
export function MapnaSettingsMenu() {
  const { config } = useConfig();
  const analyticsHref = formatAdminURL({
    adminRoute: config.routes.admin,
    path: "/analytics",
  });

  return (
    <PopupList.ButtonGroup>
      <PopupList.Button>
        <Link href={analyticsHref} prefetch={false}>
          Analytics
        </Link>
      </PopupList.Button>
    </PopupList.ButtonGroup>
  );
}

export default MapnaSettingsMenu;

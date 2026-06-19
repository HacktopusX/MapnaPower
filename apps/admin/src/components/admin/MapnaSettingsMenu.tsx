"use client";

import { PopupList } from "@payloadcms/ui";

const webUrl = (process.env.NEXT_PUBLIC_WEB_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** Gear menu above logout — public site + external tools. */
export function MapnaSettingsMenu() {
  return (
    <PopupList.ButtonGroup>
      <PopupList.Button onClick={() => window.open(webUrl, "_blank", "noopener,noreferrer")}>
        View public site
      </PopupList.Button>
    </PopupList.ButtonGroup>
  );
}

export default MapnaSettingsMenu;

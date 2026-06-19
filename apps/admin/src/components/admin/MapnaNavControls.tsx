"use client";

import { GearIcon, Logout, Popup, useTranslation } from "@payloadcms/ui";

import MapnaSettingsMenu from "./MapnaSettingsMenu";

/** Sidebar footer controls: settings gear menu + logout. */
export default function MapnaNavControls() {
  const { t } = useTranslation();

  return (
    <>
      <Popup
        button={<GearIcon ariaLabel={t("general:menu")} />}
        className="settings-menu-button"
        horizontalAlign="left"
        id="settings-menu"
        size="small"
        verticalAlign="bottom"
      >
        <MapnaSettingsMenu />
      </Popup>
      <Logout />
    </>
  );
}

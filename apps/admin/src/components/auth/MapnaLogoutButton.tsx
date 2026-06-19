"use client";

import { Link, LogOutIcon, useConfig, useTranslation } from "@payloadcms/ui";
import { formatAdminURL } from "payload/shared";

type MapnaLogoutButtonProps = {
  /** Icon-only layout for the sidebar user row. */
  compact?: boolean;
};

/** Sidebar logout control — rendered by MapnaNavUser inside custom Nav. */
export function MapnaLogoutButton({ compact = false }: MapnaLogoutButtonProps) {
  const { t } = useTranslation();
  const { config } = useConfig();

  const {
    admin: {
      routes: { logout: logoutRoute },
    },
    routes: { admin: adminRoute },
  } = config;

  return (
    <Link
      aria-label={t("authentication:logOut")}
      className={`mapna-auth-btn mapna-auth-btn--ghost mapna-logout-btn${compact ? " mapna-logout-btn--compact" : ""}`}
      href={formatAdminURL({
        adminRoute,
        path: logoutRoute,
      })}
      prefetch={false}
      title={t("authentication:logOut")}
    >
      <LogOutIcon />
      {!compact && (
        <span className="mapna-logout-btn__label">{t("authentication:logOut")}</span>
      )}
    </Link>
  );
}

export default MapnaLogoutButton;

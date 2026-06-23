import type { WidgetServerProps } from "payload";
import { formatAdminURL } from "payload/shared";

import { MapnaWidgetCard } from "@/components/dashboard/MapnaWidgetCard";

const COMING_SOON_ACTIONS = ["Create Form", "New Auction"] as const;

export default async function QuickActionsWidget({ req }: WidgetServerProps) {
  const adminRoute = req.payload.config.routes.admin;

  const activeActions = [
    {
      href: formatAdminURL({ adminRoute, path: "/collections/pages/create" }),
      label: "New Page",
    },
    {
      href: formatAdminURL({ adminRoute, path: "/collections/publications/create" }),
      label: "New Publication",
    },
    {
      href: formatAdminURL({ adminRoute, path: "/collections/media/create" }),
      label: "Upload Media",
    },
  ] as const;

  return (
    <MapnaWidgetCard title="Quick Actions">
      <div className="mapna-widget__actions">
        {activeActions.map((action) => (
          <a key={action.label} className="mapna-widget__action" href={action.href}>
            {action.label}
          </a>
        ))}
        {COMING_SOON_ACTIONS.map((label) => (
          <span key={label} className="mapna-widget__action mapna-widget__action--disabled">
            {label}
          </span>
        ))}
      </div>
    </MapnaWidgetCard>
  );
}

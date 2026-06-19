import type { WidgetServerProps } from "payload";

import { MapnaWidgetCard } from "@/components/dashboard/MapnaWidgetCard";

const ACTIVE_ACTIONS = [
  { href: "/admin/collections/pages/create", label: "New Page" },
  { href: "/admin/collections/media/create", label: "Upload Media" },
] as const;

const COMING_SOON_ACTIONS = ["Create Form", "New Auction"] as const;

export default async function QuickActionsWidget(_props: WidgetServerProps) {
  return (
    <MapnaWidgetCard title="Quick Actions">
      <div className="mapna-widget__actions">
        {ACTIVE_ACTIONS.map((action) => (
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

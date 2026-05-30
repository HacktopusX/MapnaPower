import React from "react";
import {
  formatUmamiChange,
  formatUmamiNumber,
  getUmamiDashboardUrl,
  getUmamiStats,
} from "@/lib/umami";

const STATIC_WIDGETS = [
  { label: "Published Pages", value: "12", change: "+2 this week" },
  { label: "Pending Forms", value: "8", change: "3 unread" },
  { label: "Active Auctions", value: "2", change: "1 ending soon" },
] as const;

type DashboardWidget = {
  label: string;
  value: string;
  change: string;
  href?: string;
};

const RECENT = [
  { title: "Homepage", status: "Published" },
  { title: "About MAPNA", status: "Published" },
  { title: "Oil & Gas Overview", status: "Draft" },
];

const QUICK_ACTIONS = ["New Page", "Upload Media", "Create Form", "New Auction"];

export async function MapnaDashboard() {
  const umamiStats = await getUmamiStats(7);
  const dashboardUrl = getUmamiDashboardUrl();

  const analyticsWidget: DashboardWidget = {
    label: "Page Views (7d)",
    value: umamiStats ? formatUmamiNumber(umamiStats.pageviews) : "—",
    change: umamiStats
      ? formatUmamiChange(umamiStats.pageviewsChangePct)
      : "Configure Umami in .env",
    href: dashboardUrl ?? undefined,
  };

  const widgets: DashboardWidget[] = [...STATIC_WIDGETS, analyticsWidget];

  return (
    <div className="mapna-dashboard">
      <header className="mapna-dashboard__header">
        <p className="mapna-dashboard__eyebrow">CMS</p>
        <h1 className="mapna-dashboard__title">Dashboard</h1>
        <p className="mapna-dashboard__subtitle">
          Overview of content, submissions, and platform activity.
        </p>
      </header>

      <div className="mapna-dashboard__widgets">
        {widgets.map((widget) => (
          <article key={widget.label} className="mapna-dashboard__widget">
            <p className="mapna-dashboard__widget-label">{widget.label}</p>
            <p className="mapna-dashboard__widget-value">{widget.value}</p>
            {"href" in widget && widget.href ? (
              <a
                className="mapna-dashboard__widget-change mapna-dashboard__widget-link"
                href={widget.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {widget.change} ↗
              </a>
            ) : (
              <p className="mapna-dashboard__widget-change">{widget.change}</p>
            )}
          </article>
        ))}
      </div>

      <div className="mapna-dashboard__panels">
        <section className="mapna-dashboard__panel">
          <h2 className="mapna-dashboard__panel-title">Recent Content</h2>
          <ul className="mapna-dashboard__list">
            {RECENT.map((item) => (
              <li key={item.title} className="mapna-dashboard__list-item">
                <span>{item.title}</span>
                <span className="mapna-dashboard__badge">{item.status}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mapna-dashboard__panel">
          <h2 className="mapna-dashboard__panel-title">Quick Actions</h2>
          <div className="mapna-dashboard__actions">
            {QUICK_ACTIONS.map((action) => (
              <button key={action} type="button" className="mapna-dashboard__action">
                {action}
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default MapnaDashboard;

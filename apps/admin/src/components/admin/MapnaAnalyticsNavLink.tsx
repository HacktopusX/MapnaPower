"use client";

const dashboardUrl =
  process.env.NEXT_PUBLIC_UMAMI_DASHBOARD_URL ??
  process.env.NEXT_PUBLIC_UMAMI_API_URL ??
  null;

export function MapnaAnalyticsNavLink() {
  if (!dashboardUrl) return null;

  return (
    <div className="mapna-nav-dashboard">
      <a
        className="mapna-nav-dashboard__link mapna-nav-dashboard__link--external"
        href={dashboardUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Analytics
        <span className="mapna-nav-dashboard__external-icon" aria-hidden="true">
          ↗
        </span>
      </a>
    </div>
  );
}

export default MapnaAnalyticsNavLink;

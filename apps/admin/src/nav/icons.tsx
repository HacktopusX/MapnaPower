import type { ReactNode } from "react";

type MapnaNavIconProps = {
  id: string;
  label: string;
};

const iconProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function DashboardIcon() {
  return (
    <svg {...iconProps}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20h14V9.5" />
    </svg>
  );
}

function NavigationIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 6h16M4 12h16M4 18h10" />
    </svg>
  );
}

function PagesIcon() {
  return (
    <svg {...iconProps}>
      <path d="M7 3h7l5 5v13H7z" />
      <path d="M14 3v5h5" />
    </svg>
  );
}

function NewsIcon() {
  return (
    <svg {...iconProps}>
      <path d="M5 5h14v14H5z" />
      <path d="M8 9h8M8 12h8M8 15h5" />
    </svg>
  );
}

function PublicationsIcon() {
  return (
    <svg {...iconProps}>
      <path d="M6 4h9l3 3v13H6z" />
      <path d="M15 4v3h3M8 12h8M8 15h5M8 18h6" />
    </svg>
  );
}

function MediaIcon() {
  return (
    <svg {...iconProps}>
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <circle cx="9" cy="10" r="1.5" />
      <path d="m4 17 5-4 3 3 4-5 4 6" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="8" r="3" />
      <path d="M5 20c0-3.3 3.1-5 7-5s7 1.7 7 5" />
    </svg>
  );
}

function AnalyticsIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 19V5" />
      <path d="M4 19h16" />
      <path d="M8 16V11M12 16V8M16 16v-5" />
    </svg>
  );
}

function PlaceholderIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4M12 16h.01" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg {...iconProps}>
      <path d="M14 5h5v5" />
      <path d="M10 14 19 5" />
      <path d="M19 14v5H5V5h5" />
    </svg>
  );
}

const ICONS: Record<string, () => ReactNode> = {
  dashboard: DashboardIcon,
  navigation: NavigationIcon,
  pages: PagesIcon,
  news: NewsIcon,
  publications: PublicationsIcon,
  media: MediaIcon,
  users: UsersIcon,
  analytics: AnalyticsIcon,
  slides: PlaceholderIcon,
  forms: PlaceholderIcon,
  auctions: PlaceholderIcon,
  "short-links": PlaceholderIcon,
  settings: PlaceholderIcon,
};

export function MapnaNavIcon({ id, label }: MapnaNavIconProps) {
  const Icon = ICONS[id] ?? PlaceholderIcon;

  return (
    <span className="mapna-nav__link-icon">
      <Icon />
      <span className="sr-only">{label}</span>
    </span>
  );
}

export function MapnaNavExternalIcon() {
  return (
    <span className="mapna-nav__link-icon mapna-nav__link-icon--external">
      <ExternalIcon />
    </span>
  );
}

/** Serializable nav model passed from server → client. */

export type MapnaNavLink = {
  id: string;
  label: string;
  href: string;
  external?: boolean;
  disabled?: boolean;
  badge?: string;
  /** When set, link is shown only to users with at least one of these roles. */
  roles?: string[];
  /** `exact` for dashboard/root; `prefix` for collection routes (default). */
  match?: "exact" | "prefix";
};

export type MapnaNavSection = {
  id: string;
  label: string;
  collapsible: boolean;
  defaultOpen: boolean;
  items: MapnaNavLink[];
};

export type MapnaNavModel = {
  topLinks: MapnaNavLink[];
  sections: MapnaNavSection[];
};

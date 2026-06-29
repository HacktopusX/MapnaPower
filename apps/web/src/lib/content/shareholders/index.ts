import { SHAREHOLDERS_HERO_IMAGE } from "@/lib/assets/images";

export type ReportFormat = "pdf" | "xlsx" | "pptx";

export type ShareholderReportCategory =
  | "annual"
  | "quarterly"
  | "financial"
  | "presentations"
  | "governance"
  | "agm"
  | "calendar";

export type ShareholderReport = {
  id: string;
  title: string;
  description?: string;
  publishedAt: string;
  fileSize: string;
  href: string;
  fileName: string;
  format: ReportFormat;
  category: ShareholderReportCategory;
};

export type ReportCategory = {
  id: string;
  title: string;
  description: string;
  anchor: string;
  reports: ShareholderReport[];
};

export const SHAREHOLDERS_HERO = {
  eyebrow: "Investor Relations",
  title: ["Shareholders", "& Investors"],
  intro:
    "Transparent disclosure, timely reporting, and open dialogue with our shareholders and the capital markets — supporting informed investment decisions across MAPNA's diversified industrial portfolio.",
  backgroundImage: SHAREHOLDERS_HERO_IMAGE,
  cta: { label: "Browse reports", href: "#reports" },
} as const;

export const SHAREHOLDERS_INTRO = {
  eyebrow: "Our commitment",
  title: "Building trust through disclosure",
  body: `MAPNA Group maintains a disciplined investor relations program aligned with regulatory requirements and international best practices. We publish financial statements, annual and interim reports, governance documents, and presentation materials so shareholders and analysts can assess performance across power, oil & gas, rail, and investment activities.

Operational milestones, capacity additions, and strategic partnerships are communicated alongside financial results. Detailed charts and interactive data views will be added in a future release; all current disclosures remain available for download below.`,
  highlights: [
    {
      label: "Reporting cadence",
      value: "Annual, quarterly & event-driven",
    },
    {
      label: "Primary exchange",
      value: "Tehran Stock Exchange (TSE)",
    },
    {
      label: "Ticker",
      value: "MAPN1",
    },
    {
      label: "IR contact",
      value: "investor.relations@mapna.com",
    },
  ],
} as const;

export const SHAREHOLDERS_NAV_LINKS = [
  { label: "Overview", href: "/shareholders", description: "Investor relations hub" },
  {
    label: "Stock Information",
    href: "/shareholders/stock",
    description: "Listing details, ticker, and market context",
  },
  {
    label: "Financial Reports",
    href: "/shareholders/reports",
    description: "Audited statements and financial disclosures",
  },
  {
    label: "Corporate Governance",
    href: "/shareholders/governance",
    description: "Board charters, policies, and compliance",
  },
  {
    label: "Annual Reports",
    href: "/shareholders/annual-reports",
    description: "Integrated annual reviews and sustainability",
  },
  {
    label: "Quarterly Reports",
    href: "/shareholders/quarterly-reports",
    description: "Interim results and operational updates",
  },
  {
    label: "Investor Presentations",
    href: "/shareholders/presentations",
    description: "Briefings, roadshow decks, and strategy",
  },
  {
    label: "General Assembly",
    href: "/shareholders/agm",
    description: "AGM notices, minutes, and resolutions",
  },
  {
    label: "Investor Calendar",
    href: "/shareholders/calendar",
    description: "Earnings dates, AGMs, and IR events",
  },
  {
    label: "Contact IR Team",
    href: "/shareholders/contact",
    description: "Analyst inquiries and meeting requests",
  },
] as const;

export const SHAREHOLDERS_QUICK_LINKS = [
  {
    label: "Stock Information",
    description: "Listing details, ticker, and market context",
    href: "/shareholders/stock",
  },
  {
    label: "Financial Reports",
    description: "Audited statements and financial disclosures",
    href: "/shareholders/reports",
  },
  {
    label: "Corporate Governance",
    description: "Board charters, policies, and compliance",
    href: "/shareholders/governance",
  },
  {
    label: "Annual Reports",
    description: "Integrated annual reviews and sustainability",
    href: "/shareholders/annual-reports",
  },
  {
    label: "Quarterly Reports",
    description: "Interim results and operational updates",
    href: "/shareholders/quarterly-reports",
  },
  {
    label: "Investor Presentations",
    description: "Briefings, roadshow decks, and strategy",
    href: "/shareholders/presentations",
  },
  {
    label: "General Assembly",
    description: "AGM notices, minutes, and resolutions",
    href: "/shareholders/agm",
  },
  {
    label: "Investor Calendar",
    description: "Earnings dates, AGMs, and IR events",
    href: "/shareholders/calendar",
  },
] as const;

export const STOCK_PAGE = {
  path: "/shareholders/stock",
  title: "Stock Information",
  description:
    "Listing details, ticker symbol, and market context for MAPNA Group on the Tehran Stock Exchange.",
  intro:
    "MAPNA Group (MAPN1) is listed on the Tehran Stock Exchange. Shareholders and analysts can access downloadable disclosures, governance documents, and IR contact details through this portal.",
  facts: [
    { label: "Ticker", value: "MAPN1" },
    { label: "Exchange", value: "Tehran Stock Exchange (TSE)" },
    { label: "Sector", value: "Industrials — Energy & Engineering" },
    { label: "Reporting currency", value: "Iranian Rial (IRR)" },
    { label: "Fiscal year end", value: "20 March" },
    { label: "Free float", value: "Disclosed in annual report" },
  ],
} as const;

export const CONTACT_PAGE = {
  path: "/shareholders/contact",
  title: "Contact Investor Relations",
  description:
    "Reach MAPNA Group investor relations for analyst inquiries, meeting requests, and IR announcements.",
  intro:
    "Our investor relations team supports shareholders, analysts, and institutional investors with disclosure requests, site visits, and earnings-related inquiries.",
  channels: [
    {
      label: "Email",
      value: "investor.relations@mapna.com",
      href: "mailto:investor.relations@mapna.com",
    },
    {
      label: "Phone",
      value: "+98 21 8888 0000",
      href: "tel:+982188880000",
    },
    {
      label: "Office hours",
      value: "Sun–Thu, 08:30–16:30 (IRST)",
    },
    {
      label: "Mailing address",
      value: "MAPNA Group — Investor Relations, Tehran, Iran",
    },
  ],
} as const;

export const SHAREHOLDERS_CONTACT = {
  title: "Contact Investor Relations",
  body: "For analyst inquiries, meeting requests, or subscription to IR announcements, reach our dedicated team.",
  email: "investor.relations@mapna.com",
  phone: "+98 21 8888 0000",
  href: "/shareholders/contact",
  ctaLabel: "Contact IR Team",
} as const;

export function formatReportDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export function formatLabel(format: ReportFormat): string {
  return format.toUpperCase();
}

export { CATEGORY_META, STATIC_SHAREHOLDER_REPORTS } from "./static";

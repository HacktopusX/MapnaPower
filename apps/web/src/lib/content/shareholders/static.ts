export type StaticReportFormat = "pdf" | "xlsx" | "pptx";

export type StaticShareholderReport = {
  slug: string;
  title: string;
  category:
    | "annual"
    | "quarterly"
    | "financial"
    | "presentations"
    | "governance"
    | "agm"
    | "calendar";
  description?: string;
  publishedAt: string;
  fileSizeLabel: string;
  format: StaticReportFormat;
  href: string;
  fileName: string;
};

const doc = (file: string) => `/documents/shareholders/${file}`;

export const STATIC_SHAREHOLDER_REPORTS: StaticShareholderReport[] = [
  {
    slug: "annual-2024",
    title: "Annual Report 2024",
    category: "annual",
    description: "Full-year consolidated results, segment review, and sustainability highlights.",
    publishedAt: "2025-03-15",
    fileSizeLabel: "4.2 MB",
    format: "pdf",
    href: doc("mapna-annual-report-2024.pdf"),
    fileName: "mapna-annual-report-2024.pdf",
  },
  {
    slug: "annual-2023",
    title: "Annual Report 2023",
    category: "annual",
    description: "Performance across power, oil & gas, and mobility divisions.",
    publishedAt: "2024-03-18",
    fileSizeLabel: "3.8 MB",
    format: "pdf",
    href: doc("mapna-annual-report-2023.pdf"),
    fileName: "mapna-annual-report-2023.pdf",
  },
  {
    slug: "annual-2022",
    title: "Annual Report 2022",
    category: "annual",
    description: "Post-pandemic recovery, capacity expansion, and R&D investments.",
    publishedAt: "2023-03-20",
    fileSizeLabel: "3.5 MB",
    format: "pdf",
    href: doc("mapna-annual-report-2022.pdf"),
    fileName: "mapna-annual-report-2022.pdf",
  },
  {
    slug: "q3-2025",
    title: "Q3 2025 Interim Report",
    category: "quarterly",
    description: "Nine-month consolidated results and segment performance.",
    publishedAt: "2025-11-08",
    fileSizeLabel: "1.6 MB",
    format: "pdf",
    href: doc("mapna-quarterly-q3-2025.pdf"),
    fileName: "mapna-quarterly-q3-2025.pdf",
  },
  {
    slug: "q2-2025",
    title: "Q2 2025 Interim Report",
    category: "quarterly",
    description: "Half-year results, project pipeline, and order backlog.",
    publishedAt: "2025-08-12",
    fileSizeLabel: "1.5 MB",
    format: "pdf",
    href: doc("mapna-quarterly-q2-2025.pdf"),
    fileName: "mapna-quarterly-q2-2025.pdf",
  },
  {
    slug: "q1-2025",
    title: "Q1 2025 Interim Report",
    category: "quarterly",
    description: "First-quarter revenue, commissioning milestones, and outlook.",
    publishedAt: "2025-05-10",
    fileSizeLabel: "1.4 MB",
    format: "pdf",
    href: doc("mapna-quarterly-q1-2025.pdf"),
    fileName: "mapna-quarterly-q1-2025.pdf",
  },
  {
    slug: "fs-2024",
    title: "Audited Financial Statements 2024",
    category: "financial",
    description: "Consolidated balance sheet, income statement, and cash flows.",
    publishedAt: "2025-03-15",
    fileSizeLabel: "2.1 MB",
    format: "pdf",
    href: doc("mapna-financial-statements-2024.pdf"),
    fileName: "mapna-financial-statements-2024.pdf",
  },
  {
    slug: "fs-2024-xlsx",
    title: "Financial Data Workbook 2024",
    category: "financial",
    description: "Segment breakdowns and five-year summary figures.",
    publishedAt: "2025-03-15",
    fileSizeLabel: "890 KB",
    format: "xlsx",
    href: doc("mapna-financial-data-2024.xlsx"),
    fileName: "mapna-financial-data-2024.xlsx",
  },
  {
    slug: "fs-2023",
    title: "Audited Financial Statements 2023",
    category: "financial",
    publishedAt: "2024-03-18",
    fileSizeLabel: "2.0 MB",
    format: "pdf",
    href: doc("mapna-financial-statements-2023.pdf"),
    fileName: "mapna-financial-statements-2023.pdf",
  },
  {
    slug: "pres-h1-2025",
    title: "H1 2025 Investor Briefing",
    category: "presentations",
    description: "Management presentation on half-year results and project pipeline.",
    publishedAt: "2025-08-14",
    fileSizeLabel: "3.2 MB",
    format: "pdf",
    href: doc("mapna-investor-briefing-h1-2025.pdf"),
    fileName: "mapna-investor-briefing-h1-2025.pdf",
  },
  {
    slug: "pres-strategy-2025",
    title: "Group Strategy Update 2025",
    category: "presentations",
    description: "Long-term growth pillars across power, mobility, and oil & gas.",
    publishedAt: "2025-06-02",
    fileSizeLabel: "5.1 MB",
    format: "pptx",
    href: doc("mapna-strategy-update-2025.pptx"),
    fileName: "mapna-strategy-update-2025.pptx",
  },
  {
    slug: "pres-fy2024",
    title: "FY 2024 Results Presentation",
    category: "presentations",
    publishedAt: "2025-03-20",
    fileSizeLabel: "2.8 MB",
    format: "pdf",
    href: doc("mapna-fy2024-results.pdf"),
    fileName: "mapna-fy2024-results.pdf",
  },
  {
    slug: "gov-charter",
    title: "Board of Directors Charter",
    category: "governance",
    publishedAt: "2024-01-10",
    fileSizeLabel: "420 KB",
    format: "pdf",
    href: doc("mapna-board-charter.pdf"),
    fileName: "mapna-board-charter.pdf",
  },
  {
    slug: "gov-committees",
    title: "Committee Terms of Reference",
    category: "governance",
    description: "Audit, risk, nomination, and remuneration committees.",
    publishedAt: "2024-01-10",
    fileSizeLabel: "680 KB",
    format: "pdf",
    href: doc("mapna-committee-terms.pdf"),
    fileName: "mapna-committee-terms.pdf",
  },
  {
    slug: "gov-code",
    title: "Corporate Governance Code",
    category: "governance",
    publishedAt: "2023-06-15",
    fileSizeLabel: "540 KB",
    format: "pdf",
    href: doc("mapna-governance-code.pdf"),
    fileName: "mapna-governance-code.pdf",
  },
  {
    slug: "agm-2025-notice",
    title: "AGM 2025 — Notice & Agenda",
    category: "agm",
    publishedAt: "2025-05-01",
    fileSizeLabel: "310 KB",
    format: "pdf",
    href: doc("mapna-agm-2025-notice.pdf"),
    fileName: "mapna-agm-2025-notice.pdf",
  },
  {
    slug: "agm-2024-minutes",
    title: "AGM 2024 — Minutes",
    category: "agm",
    publishedAt: "2024-06-20",
    fileSizeLabel: "480 KB",
    format: "pdf",
    href: doc("mapna-agm-2024-minutes.pdf"),
    fileName: "mapna-agm-2024-minutes.pdf",
  },
  {
    slug: "agm-2024-resolutions",
    title: "AGM 2024 — Resolutions",
    category: "agm",
    publishedAt: "2024-06-20",
    fileSizeLabel: "220 KB",
    format: "pdf",
    href: doc("mapna-agm-2024-resolutions.pdf"),
    fileName: "mapna-agm-2024-resolutions.pdf",
  },
  {
    slug: "cal-2025",
    title: "Investor Calendar 2025",
    category: "calendar",
    description: "Scheduled earnings, AGMs, and roadshow dates for the year.",
    publishedAt: "2025-01-08",
    fileSizeLabel: "180 KB",
    format: "pdf",
    href: doc("mapna-investor-calendar-2025.pdf"),
    fileName: "mapna-investor-calendar-2025.pdf",
  },
];

export const STATIC_REPORTS_BY_SLUG = new Map(
  STATIC_SHAREHOLDER_REPORTS.map((report) => [report.slug, report]),
);

export const CATEGORY_META = [
  {
    id: "annual",
    title: "Annual Reports",
    description:
      "Integrated annual reviews covering financial performance, operations, and strategic outlook.",
    anchor: "annual-reports",
  },
  {
    id: "quarterly",
    title: "Quarterly Reports",
    description: "Interim financial statements and operational commentary by quarter.",
    anchor: "quarterly-reports",
  },
  {
    id: "financial",
    title: "Financial Reports",
    description: "Audited financial statements, notes, and supplementary disclosures.",
    anchor: "financial-reports",
  },
  {
    id: "presentations",
    title: "Investor Presentations",
    description: "Strategy briefings, earnings calls, and conference materials.",
    anchor: "presentations",
  },
  {
    id: "governance",
    title: "Corporate Governance",
    description: "Board charters, committee terms of reference, and policy documents.",
    anchor: "governance",
  },
  {
    id: "agm",
    title: "General Assembly",
    description: "Annual general meeting notices, agendas, minutes, and resolutions.",
    anchor: "agm",
  },
  {
    id: "calendar",
    title: "Investor Calendar",
    description: "Key dates for earnings releases, AGMs, and investor events.",
    anchor: "calendar",
  },
] as const;

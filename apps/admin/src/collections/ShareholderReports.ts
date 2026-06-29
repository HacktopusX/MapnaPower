import type { CollectionConfig } from "payload";

import {
  revalidateWebCacheOnShareholderReportChange,
  revalidateWebCacheOnShareholderReportDelete,
} from "../hooks/revalidateWebCache";
import { flattenShareholderReportLocales } from "../hooks/flattenShareholderReportLocales";

export const SHAREHOLDER_REPORT_CATEGORIES = [
  { label: "Annual Reports", value: "annual" },
  { label: "Quarterly Reports", value: "quarterly" },
  { label: "Financial Reports", value: "financial" },
  { label: "Investor Presentations", value: "presentations" },
  { label: "Corporate Governance", value: "governance" },
  { label: "General Assembly", value: "agm" },
  { label: "Investor Calendar", value: "calendar" },
] as const;

export const SHAREHOLDER_REPORT_FORMATS = [
  { label: "PDF", value: "pdf" },
  { label: "Excel", value: "xlsx" },
  { label: "PowerPoint", value: "pptx" },
] as const;

export const ShareholderReports: CollectionConfig = {
  slug: "shareholder-reports",
  labels: {
    singular: "Shareholder Report",
    plural: "Shareholder Reports",
  },
  admin: {
    useAsTitle: "title",
    group: "Content",
    defaultColumns: ["title", "category", "publishedAt", "status"],
  },
  access: {
    read: ({ req }) => {
      if (req.user) return true;
      return { status: { equals: "published" } };
    },
  },
  hooks: {
    afterRead: [flattenShareholderReportLocales],
    afterChange: [revalidateWebCacheOnShareholderReportChange],
    afterDelete: [revalidateWebCacheOnShareholderReportDelete],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      admin: {
        components: {
          Cell: "@/components/admin/cells/LocalizedTextCell#LocalizedTextCell",
        },
      },
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      admin: {
        description: "Stable id used for static fallback overrides (e.g. annual-2024).",
        components: {
          Cell: "@/components/admin/cells/LocalizedTextCell#LocalizedTextCell",
        },
      },
    },
    {
      name: "category",
      type: "select",
      required: true,
      options: [...SHAREHOLDER_REPORT_CATEGORIES],
    },
    {
      name: "description",
      type: "textarea",
    },
    {
      name: "file",
      type: "upload",
      relationTo: "media",
      admin: {
        description:
          "Downloadable report file. Until uploaded, the public site uses the static fallback path.",
      },
    },
    {
      name: "format",
      type: "select",
      required: true,
      options: [...SHAREHOLDER_REPORT_FORMATS],
    },
    {
      name: "fileSizeLabel",
      type: "text",
      admin: {
        description: 'Display size, e.g. "4.2 MB".',
        components: {
          Cell: "@/components/admin/cells/LocalizedTextCell#LocalizedTextCell",
        },
      },
    },
    {
      name: "publishedAt",
      type: "date",
      admin: {
        date: {
          pickerAppearance: "dayOnly",
        },
      },
    },
    {
      name: "status",
      type: "select",
      defaultValue: "draft",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Published", value: "published" },
      ],
    },
    {
      name: "metaTitle",
      type: "text",
    },
    {
      name: "metaDescription",
      type: "textarea",
    },
  ],
};

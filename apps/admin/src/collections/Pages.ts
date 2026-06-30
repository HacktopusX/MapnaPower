import type { CollectionConfig } from "payload";

import { pageBlocks } from "../blocks";
import {
  revalidateWebCacheOnPageChange,
  revalidateWebCacheOnPageDelete,
} from "../hooks/revalidateWebCache";
import { buildPagePreviewUrl } from "../lib/previewUrl";

export const Pages: CollectionConfig = {
  slug: "pages",
  admin: {
    useAsTitle: "title",
    group: "Content",
    defaultColumns: ["title", "slug", "status", "updatedAt"],
    description:
      "Compose public pages with layout blocks. Homepage uses slug “home”.",
    preview: (doc) => buildPagePreviewUrl(doc),
    livePreview: {
      url: ({ data }) => buildPagePreviewUrl(data),
      breakpoints: [
        { label: "Mobile", name: "mobile", width: 375, height: 667 },
        { label: "Tablet", name: "tablet", width: 768, height: 1024 },
        { label: "Desktop", name: "desktop", width: 1280, height: 800 },
      ],
    },
  },
  versions: {
    drafts: {
      autosave: {
        interval: 1200,
      },
    },
  },
  access: {
    read: ({ req }) => {
      if (req.user) return true;
      return { _status: { equals: "published" } };
    },
  },
  hooks: {
    afterChange: [revalidateWebCacheOnPageChange],
    afterDelete: [revalidateWebCacheOnPageDelete],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      localized: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      admin: {
        description: "Unique identifier — used in URLs when path is empty",
      },
    },
    {
      name: "path",
      type: "text",
      localized: true,
      admin: {
        description:
          "Public URL path (e.g. /company/about). Leave empty to use /{slug}; home uses /.",
      },
    },
    {
      name: "status",
      type: "select",
      defaultValue: "draft",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Published", value: "published" },
        { label: "Scheduled", value: "scheduled" },
      ],
    },
    {
      name: "metaTitle",
      type: "text",
      localized: true,
      admin: {
        description:
          "Overrides the page title in search results (50–60 chars). Leave blank to use the page title.",
      },
    },
    {
      name: "metaDescription",
      type: "textarea",
      localized: true,
      admin: {
        description:
          "Overrides the default description in search snippets (150–160 chars).",
      },
    },
    {
      name: "layout",
      type: "blocks",
      blocks: pageBlocks,
      admin: {
        description:
          "Page sections in display order. Used by the public site block renderer.",
      },
    },
  ],
};

import type { CollectionConfig } from "payload";

import { limitBreakingNewsOnToast } from "../hooks/limitBreakingNewsOnToast";
import {
  revalidateWebCacheOnNewsChange,
  revalidateWebCacheOnNewsDelete,
} from "../hooks/revalidateWebCache";
import { MAX_BREAKING_NEWS_ON_TOAST } from "../lib/breakingNewsLimit";

export const News: CollectionConfig = {
  slug: "news",
  admin: {
    useAsTitle: "title",
    group: "Content",
    defaultColumns: ["title", "category", "publishedAt", "status"],
    components: {
      views: {
        list: {
          Component: "@/components/views/news/NewsDashboardView",
        },
      },
    },
  },
  access: {
    read: ({ req }) => {
      if (req.user) return true;
      return { status: { equals: "published" } };
    },
  },
  hooks: {
    beforeChange: [limitBreakingNewsOnToast],
    afterChange: [revalidateWebCacheOnNewsChange],
    afterDelete: [revalidateWebCacheOnNewsDelete],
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
    },
    {
      name: "category",
      type: "text",
      required: true,
      localized: true,
    },
    {
      name: "publishedAt",
      type: "date",
      admin: {
        date: {
          pickerAppearance: "dayAndTime",
        },
      },
    },
    {
      name: "featuredImage",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "excerpt",
      type: "textarea",
      localized: true,
    },
    {
      name: "body",
      type: "richText",
      localized: true,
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
      name: "visitsPast24Hours",
      type: "ui",
      admin: {
        position: "sidebar",
        components: {
          Field: "@/components/fields/NewsVisitsPast24HoursField",
        },
      },
    },
    {
      name: "breakingNewsOnToast",
      type: "checkbox",
      defaultValue: false,
      admin: {
        description: `Show on the homepage dock (max ${MAX_BREAKING_NEWS_ON_TOAST}). Toggle from the News list or here. Status must be Published.`,
      },
    },
    {
      name: "toastTag",
      type: "text",
      defaultValue: "Breaking News",
      localized: true,
      admin: {
        description: "Label on the homepage dock badge (e.g. Breaking News, Alert).",
        condition: (_, siblingData) => Boolean(siblingData?.breakingNewsOnToast),
      },
    },
    {
      name: "metaTitle",
      type: "text",
      localized: true,
      admin: {
        description:
          "Overrides the article title in search results (50–60 chars). Leave blank to use the article title.",
      },
    },
    {
      name: "metaDescription",
      type: "textarea",
      localized: true,
      admin: {
        description:
          "Overrides the article excerpt in search snippets (150–160 chars). Leave blank to use the excerpt.",
      },
    },
  ],
};

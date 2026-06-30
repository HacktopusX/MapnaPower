import type { CollectionConfig } from "payload";

import { ensureSingleFeaturedPublication } from "../hooks/ensureSingleFeaturedPublication";
import {
  revalidateWebCacheOnPublicationChange,
  revalidateWebCacheOnPublicationDelete,
} from "../hooks/revalidateWebCache";

export const PUBLICATION_CATEGORIES = [
  { label: "Technology", value: "technology" },
  { label: "Engineering", value: "engineering" },
  { label: "Sustainability", value: "sustainability" },
  { label: "Research & Development", value: "research" },
  { label: "Corporate", value: "corporate" },
] as const;

export const Publications: CollectionConfig = {
  slug: "publications",
  admin: {
    useAsTitle: "title",
    group: "Content",
    defaultColumns: ["title", "category", "publishedAt", "status", "featured"],
    components: {
      views: {
        list: {
          Component: "@/components/views/publications/PublicationsDashboardView",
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
    beforeChange: [ensureSingleFeaturedPublication],
    afterChange: [revalidateWebCacheOnPublicationChange],
    afterDelete: [revalidateWebCacheOnPublicationDelete],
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
      type: "select",
      required: true,
      options: [...PUBLICATION_CATEGORIES],
    },
    {
      name: "tags",
      type: "array",
      labels: { singular: "Tag", plural: "Tags" },
      fields: [
        {
          name: "label",
          type: "text",
          required: true,
          localized: true,
        },
      ],
    },
    {
      name: "authorName",
      type: "text",
      defaultValue: "MAPNA Group",
      localized: true,
      admin: {
        description: "Display name shown on the public site.",
      },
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
      name: "readMinutes",
      type: "number",
      min: 1,
      admin: {
        description: "Estimated reading time in minutes.",
      },
    },
    {
      name: "featured",
      type: "checkbox",
      defaultValue: false,
      admin: {
        description: "Highlight as the featured publication on the listing page.",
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
      localized: true,
      admin: {
        description:
          "Overrides the publication title in search results (50–60 chars). Leave blank to use the title.",
      },
    },
    {
      name: "metaDescription",
      type: "textarea",
      localized: true,
      admin: {
        description:
          "Overrides the excerpt in search snippets (150–160 chars). Leave blank to use the excerpt.",
      },
    },
  ],
};

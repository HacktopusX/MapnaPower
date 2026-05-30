import type { CollectionConfig } from "payload";

export const Pages: CollectionConfig = {
  slug: "pages",
  admin: {
    useAsTitle: "title",
    group: "Content",
    defaultColumns: ["title", "slug", "status", "updatedAt"],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      admin: {
        description: "Reserved for future SEO routes",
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
      admin: {
        description: "SEO hook — deferred in MVP",
      },
    },
    {
      name: "metaDescription",
      type: "textarea",
      admin: {
        description: "SEO hook — deferred in MVP",
      },
    },
  ],
};

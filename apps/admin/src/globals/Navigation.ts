import type { GlobalConfig } from "payload";

import { navLinkFields, topLevelLinkTargetFields } from "../fields/navLinkFields";
import { flattenNavigationLocales } from "../hooks/flattenNavigationLocales";
import { revalidateWebCacheOnNavigationChange } from "../hooks/revalidateWebCacheOnNavigationChange";
import { DEFAULT_NAVIGATION_ITEMS } from "../seed/defaultNavigation";

const menuItemRowLabel = {
  path: "@/components/admin/navigation/FieldRowLabel#FieldRowLabel",
  clientProps: {
    fieldName: "label",
    fallback: "Menu item",
  },
} as const;

const sectionRowLabel = {
  path: "@/components/admin/navigation/FieldRowLabel#FieldRowLabel",
  clientProps: {
    fieldName: "title",
    fallback: "Section",
  },
} as const;

const linkRowLabel = {
  path: "@/components/admin/navigation/FieldRowLabel#FieldRowLabel",
  clientProps: {
    fieldName: "label",
    fallback: "Link",
  },
} as const;

const featuredRowLabel = {
  path: "@/components/admin/navigation/FieldRowLabel#FieldRowLabel",
  clientProps: {
    fieldName: "title",
    fallback: "Featured",
  },
} as const;

export const Navigation: GlobalConfig = {
  slug: "navigation",
  label: "Navigation",
  admin: {
    group: "Content",
    description:
      "Public site header menu — drag items to reorder. Mega menus can include CMS pages or custom links.",
  },
  access: {
    read: () => true,
    update: ({ req }) => Boolean(req.user),
  },
  hooks: {
    afterRead: [flattenNavigationLocales],
    afterChange: [revalidateWebCacheOnNavigationChange],
  },
  fields: [
    {
      name: "items",
      type: "array",
      label: "Menu items",
      defaultValue: DEFAULT_NAVIGATION_ITEMS,
      admin: {
        initCollapsed: false,
        description: "Top-level links appear left-to-right in this order.",
        components: {
          RowLabel: menuItemRowLabel,
        },
      },
      fields: [
        {
          name: "label",
          type: "text",
          required: true,
          localized: true,
        },
        {
          name: "navKey",
          type: "text",
          admin: {
            description:
              "Stable id for menus (e.g. company). Auto-generated from label if empty.",
          },
        },
        {
          name: "type",
          type: "select",
          required: true,
          defaultValue: "link",
          options: [
            { label: "Simple link", value: "link" },
            { label: "Mega menu", value: "mega" },
          ],
        },
        ...topLevelLinkTargetFields,
        {
          name: "columns",
          type: "array",
          label: "Mega menu columns",
          admin: {
            condition: (_, siblingData) => siblingData?.type === "mega",
            initCollapsed: false,
          },
          fields: [
            {
              name: "sections",
              type: "array",
              admin: {
                components: {
                  RowLabel: sectionRowLabel,
                },
              },
              fields: [
                {
                  name: "title",
                  type: "text",
                  required: true,
                  localized: true,
                },
                {
                  name: "links",
                  type: "array",
                  admin: {
                    components: {
                      RowLabel: linkRowLabel,
                    },
                  },
                  fields: navLinkFields,
                },
              ],
            },
            {
              name: "featured",
              type: "array",
              admin: {
                description: "Optional featured cards (shown when section has no links).",
                components: {
                  RowLabel: featuredRowLabel,
                },
              },
              fields: [
                { name: "title", type: "text", required: true, localized: true },
                { name: "href", type: "text", required: true },
                { name: "image", type: "upload", relationTo: "media" },
                {
                  name: "imageUrl",
                  type: "text",
                  admin: { description: "External image URL if no media upload" },
                },
                { name: "imageAlt", type: "text", localized: true },
              ],
            },
            {
              name: "image",
              type: "group",
              admin: {
                description: "Optional image column with overlay links.",
              },
              fields: [
                { name: "media", type: "upload", relationTo: "media" },
                {
                  name: "imageUrl",
                  type: "text",
                  admin: { description: "External image URL if no media upload" },
                },
                { name: "alt", type: "text", localized: true },
                {
                  name: "links",
                  type: "array",
                  admin: {
                    components: {
                      RowLabel: linkRowLabel,
                    },
                  },
                  fields: navLinkFields,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

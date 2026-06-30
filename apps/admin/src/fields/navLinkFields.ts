import type { Field } from "payload";

export const navLinkFields = [
  {
    name: "label",
    type: "text",
    localized: true,
    admin: {
      description: "Optional — defaults to the selected page title",
    },
  },
  {
    name: "linkType",
    type: "radio",
    defaultValue: "page",
    options: [
      { label: "CMS page", value: "page" },
      { label: "Custom URL", value: "custom" },
    ],
  },
  {
    name: "page",
    type: "relationship",
    relationTo: "pages",
    admin: {
      condition: (_, siblingData) => siblingData?.linkType === "page",
    },
    filterOptions: {
      status: { equals: "published" },
    },
  },
  {
    name: "href",
    type: "text",
    admin: {
      condition: (_, siblingData) => siblingData?.linkType === "custom",
      description: "e.g. /company/about or #contact",
    },
  },
] as const satisfies Field[];

export const topLevelLinkTargetFields = [
  {
    name: "linkType",
    type: "radio",
    defaultValue: "custom",
    options: [
      { label: "CMS page", value: "page" },
      { label: "Custom URL", value: "custom" },
    ],
    admin: {
      condition: (_, siblingData) =>
        siblingData?.type === "link" || siblingData?.type === "mega",
    },
  },
  {
    name: "page",
    type: "relationship",
    relationTo: "pages",
    admin: {
      condition: (_, siblingData) =>
        (siblingData?.type === "link" || siblingData?.type === "mega") &&
        siblingData?.linkType === "page",
    },
    filterOptions: {
      status: { equals: "published" },
    },
  },
  {
    name: "href",
    type: "text",
    admin: {
      condition: (_, siblingData) =>
        (siblingData?.type === "link" || siblingData?.type === "mega") &&
        siblingData?.linkType === "custom",
      description: "Landing URL for simple links, or optional overview URL for mega menus.",
    },
  },
] as const satisfies Field[];

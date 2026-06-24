import type { Block } from "payload";

export const HeroBlock: Block = {
  slug: "hero",
  interfaceName: "HeroBlock",
  labels: { singular: "Hero", plural: "Heroes" },
  fields: [
    {
      name: "eyebrow",
      type: "text",
      localized: true,
      defaultValue: "ENGINEERING PROGRESS",
    },
    {
      name: "headline",
      type: "text",
      required: true,
      localized: true,
      defaultValue: "Empowering Tomorrow",
    },
    {
      name: "body",
      type: "textarea",
      localized: true,
      defaultValue:
        "As an innovative and solution-oriented company, we are dedicated to enhancing the quality of life and fostering a better world through cutting-edge technologies and advanced engineering solutions.",
    },
    {
      name: "ctaLabel",
      type: "text",
      localized: true,
      defaultValue: "Explore Our Work",
    },
    {
      name: "ctaUrl",
      type: "text",
      defaultValue: "#fields",
    },
    {
      name: "background",
      type: "upload",
      relationTo: "media",
      admin: {
        description: "Optional. Falls back to placeholder image when empty.",
      },
    },
    {
      name: "imageSeed",
      type: "text",
      defaultValue: "powerplant",
      admin: {
        description: "Picsum placeholder seed when no background upload is set.",
      },
    },
  ],
};

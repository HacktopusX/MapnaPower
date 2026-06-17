import type { Block } from "payload";

export const NewsSliderBlock: Block = {
  slug: "newsSlider",
  interfaceName: "NewsSliderBlock",
  labels: { singular: "News slider", plural: "News sliders" },
  fields: [
    {
      name: "backgroundSeed",
      type: "text",
      defaultValue: "powerplant",
    },
    {
      name: "items",
      type: "array",
      minRows: 1,
      fields: [
        { name: "title", type: "text", required: true },
        {
          name: "imageSeed",
          type: "text",
          defaultValue: "engineering",
          admin: { description: "Picsum seed for card thumbnail." },
        },
      ],
    },
  ],
};

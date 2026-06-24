import type { Block } from "payload";

export const StatsBlock: Block = {
  slug: "stats",
  interfaceName: "StatsBlock",
  labels: { singular: "Statistics", plural: "Statistics" },
  fields: [
    {
      name: "items",
      type: "array",
      minRows: 1,
      maxRows: 6,
      fields: [
        { name: "value", type: "number", required: true },
        { name: "suffix", type: "text", defaultValue: "", localized: true },
        { name: "label", type: "text", required: true, localized: true },
      ],
    },
  ],
};

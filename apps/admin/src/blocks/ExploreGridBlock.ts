import type { Block } from "payload";

export const ExploreGridBlock: Block = {
  slug: "exploreGrid",
  interfaceName: "ExploreGridBlock",
  labels: { singular: "Explore grid", plural: "Explore grids" },
  fields: [
    {
      name: "tiles",
      type: "array",
      minRows: 1,
      fields: [
        { name: "title", type: "text", required: true },
        { name: "subtitle", type: "textarea" },
        { name: "href", type: "text", defaultValue: "#" },
        { name: "imageSeed", type: "text", defaultValue: "turbine" },
        { name: "badge", type: "text" },
      ],
    },
  ],
};

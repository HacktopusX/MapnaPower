import type { Block } from "payload";

export const FieldsOfActivityBlock: Block = {
  slug: "fieldsOfActivity",
  interfaceName: "FieldsOfActivityBlock",
  labels: { singular: "Fields of activity", plural: "Fields of activity" },
  fields: [
    {
      name: "intro",
      type: "textarea",
      localized: true,
      defaultValue:
        "MAPNA plays a leading role in various industrial fields by utilizing its unparalleled engineering potential.",
    },
    {
      name: "cards",
      type: "array",
      minRows: 1,
      fields: [
        { name: "label", type: "text", required: true, localized: true },
        { name: "href", type: "text", defaultValue: "#" },
        { name: "imageSeed", type: "text", defaultValue: "turbine" },
      ],
    },
  ],
};

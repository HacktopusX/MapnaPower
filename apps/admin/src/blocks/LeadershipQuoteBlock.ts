import type { Block } from "payload";

export const LeadershipQuoteBlock: Block = {
  slug: "leadershipQuote",
  interfaceName: "LeadershipQuoteBlock",
  labels: { singular: "Leadership quote", plural: "Leadership quotes" },
  fields: [
    {
      name: "quote",
      type: "textarea",
      required: true,
      localized: true,
      defaultValue:
        "Our mission is to develop projects that transcend time and geography, improving environmental, social, and economic conditions while paving the way for a sustainable future for generations to come.",
    },
    { name: "name", type: "text", defaultValue: "Mohammad Owliya", localized: true },
    { name: "title", type: "text", defaultValue: "President, MAPNA Group", localized: true },
    {
      name: "photo",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "imageSeed",
      type: "text",
      defaultValue: "portrait",
    },
  ],
};

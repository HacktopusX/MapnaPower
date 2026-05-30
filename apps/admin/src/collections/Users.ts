import type { CollectionConfig } from "payload";

export const Users: CollectionConfig = {
  slug: "users",
  admin: {
    useAsTitle: "email",
    group: "Administration",
  },
  auth: true,
  fields: [
    {
      name: "name",
      type: "text",
    },
    {
      name: "roles",
      type: "select",
      hasMany: true,
      defaultValue: ["editor"],
      options: [
        { label: "Super Admin", value: "super_admin" },
        { label: "Editor", value: "editor" },
        { label: "Analyst", value: "analyst" },
        { label: "Auction Manager", value: "auction_manager" },
        { label: "Viewer", value: "viewer" },
      ],
    },
  ],
};

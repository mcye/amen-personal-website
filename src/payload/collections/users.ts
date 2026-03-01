import type { CollectionConfig } from "payload";
import { isOwner } from "@/src/payload/access/is-owner";

export const Users: CollectionConfig = {
  slug: "users",
  admin: {
    useAsTitle: "email",
  },
  auth: true,
  access: {
    create: isOwner,
    delete: isOwner,
    read: isOwner,
    update: isOwner,
  },
  fields: [
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "editor",
      options: [
        { label: "Owner", value: "owner" },
        { label: "Editor", value: "editor" },
      ],
    },
    {
      name: "displayName",
      type: "text",
    },
  ],
};


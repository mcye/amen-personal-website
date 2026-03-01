import type { CollectionConfig } from "payload";
import { isOwner } from "@/src/payload/access/is-owner";
import { isOwnerOrEditor } from "@/src/payload/access/is-owner-or-editor";

export const Contacts: CollectionConfig = {
  slug: "contacts",
  access: {
    create: () => true,
    delete: isOwner,
    read: isOwnerOrEditor,
    update: isOwnerOrEditor,
  },
  admin: {
    useAsTitle: "email",
    defaultColumns: ["name", "email", "status", "createdAt"],
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "email",
      type: "email",
      required: true,
    },
    {
      name: "message",
      type: "textarea",
      required: true,
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "unread",
      options: [
        { label: "Unread", value: "unread" },
        { label: "Processed", value: "processed" },
      ],
    },
  ],
};


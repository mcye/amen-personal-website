import type { CollectionConfig } from "payload";
import { isOwnerOrEditor } from "@/src/payload/access/is-owner-or-editor";

export const Experiences: CollectionConfig = {
  slug: "experiences",
  access: {
    create: isOwnerOrEditor,
    delete: isOwnerOrEditor,
    read: () => true,
    update: isOwnerOrEditor,
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "organization", "startDate", "endDate"],
  },
  fields: [
    {
      name: "title",
      type: "text",
      localized: true,
      required: true,
    },
    {
      name: "organization",
      type: "text",
      required: true,
    },
    {
      name: "location",
      type: "text",
    },
    {
      name: "summary",
      type: "textarea",
      localized: true,
    },
    {
      name: "startDate",
      type: "date",
      required: true,
    },
    {
      name: "endDate",
      type: "date",
    },
    {
      name: "isCurrent",
      type: "checkbox",
      defaultValue: false,
    },
  ],
};


import type { CollectionConfig } from "payload";
import { isOwnerOrEditor } from "@/src/payload/access/is-owner-or-editor";

export const Projects: CollectionConfig = {
  slug: "projects",
  access: {
    create: isOwnerOrEditor,
    delete: isOwnerOrEditor,
    read: () => true,
    update: isOwnerOrEditor,
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "highlight", "status", "updatedAt"],
  },
  fields: [
    {
      name: "title",
      type: "text",
      localized: true,
      required: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
    },
    {
      name: "summary",
      type: "textarea",
      localized: true,
      required: true,
    },
    {
      name: "content",
      type: "richText",
      localized: true,
      required: true,
    },
    {
      name: "techStack",
      type: "array",
      fields: [
        {
          name: "name",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "repoUrl",
      type: "text",
    },
    {
      name: "demoUrl",
      type: "text",
    },
    {
      name: "highlight",
      type: "checkbox",
      defaultValue: false,
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "draft",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Published", value: "published" },
      ],
    },
    {
      name: "publishedAt",
      type: "date",
    },
    {
      name: "seo",
      type: "group",
      fields: [
        {
          name: "title",
          type: "text",
          localized: true,
        },
        {
          name: "description",
          type: "textarea",
          localized: true,
        },
      ],
    },
  ],
};


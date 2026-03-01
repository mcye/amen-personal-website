import type { GlobalConfig } from "payload";
import { isOwnerOrEditor } from "@/src/payload/access/is-owner-or-editor";

export const SiteSettings: GlobalConfig = {
  slug: "siteSettings",
  access: {
    read: () => true,
    update: isOwnerOrEditor,
  },
  fields: [
    {
      name: "siteTitle",
      type: "text",
      localized: true,
      required: true,
    },
    {
      name: "tagline",
      type: "text",
      localized: true,
    },
    {
      name: "defaultSeoTitle",
      type: "text",
      localized: true,
    },
    {
      name: "defaultSeoDescription",
      type: "textarea",
      localized: true,
    },
    {
      name: "socialLinks",
      type: "array",
      fields: [
        {
          name: "label",
          type: "text",
          required: true,
        },
        {
          name: "url",
          type: "text",
          required: true,
        },
      ],
    },
  ],
};


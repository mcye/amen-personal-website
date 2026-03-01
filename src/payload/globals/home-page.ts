import type { GlobalConfig } from "payload";
import { isOwnerOrEditor } from "@/src/payload/access/is-owner-or-editor";

export const HomePage: GlobalConfig = {
  slug: "homePage",
  access: {
    read: () => true,
    update: isOwnerOrEditor,
  },
  fields: [
    {
      name: "heroTitle",
      type: "text",
      localized: true,
      required: true,
    },
    {
      name: "heroSubtitle",
      type: "textarea",
      localized: true,
    },
    {
      name: "featuredProjectSlugs",
      type: "array",
      fields: [
        {
          name: "slug",
          type: "text",
          required: true,
        },
      ],
    },
  ],
};


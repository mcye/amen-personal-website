import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { Contacts } from "@/src/payload/collections/contacts";
import { Experiences } from "@/src/payload/collections/experiences";
import { Posts } from "@/src/payload/collections/posts";
import { Projects } from "@/src/payload/collections/projects";
import { Users } from "@/src/payload/collections/users";
import { HomePage } from "@/src/payload/globals/home-page";
import { Navigation } from "@/src/payload/globals/navigation";
import { SiteSettings } from "@/src/payload/globals/site-settings";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
  },
  collections: [Users, Posts, Projects, Experiences, Contacts],
  globals: [SiteSettings, Navigation, HomePage],
  db: postgresAdapter({
    pool: {
      connectionString:
        process.env.DATABASE_URI ??
        "postgres://postgres:postgres@127.0.0.1:5432/amen_personal_website",
    },
  }),
  editor: lexicalEditor(),
  localization: {
    locales: ["zh-CN", "en-US"],
    defaultLocale: "zh-CN",
    fallback: true,
  },
  secret: process.env.PAYLOAD_SECRET ?? "dev-secret-change-me",
  typescript: {
    outputFile: path.resolve(dirname, "src/payload/payload-types.ts"),
  },
});


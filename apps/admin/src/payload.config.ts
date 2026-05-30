import path from "path";
import { fileURLToPath } from "url";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import sharp from "sharp";

import { Media } from "./collections/Media";
import { News } from "./collections/News";
import { Pages } from "./collections/Pages";
import { Users } from "./collections/Users";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: "— MAPNA CMS",
    },
    components: {
      beforeLogin: ["@/components/BeforeLogin"],
      beforeNav: ["@/components/admin/MapnaNavBrand"],
      beforeNavLinks: ["@/components/admin/MapnaNavDashboardLink"],
      afterNavLinks: [
        "@/components/admin/MapnaAnalyticsNavLink",
        "@/components/admin/MapnaFutureNavLinks",
      ],
      afterNav: ["@/components/admin/MapnaNavUser"],
      beforeDashboard: ["@/components/admin/MapnaDashboard"],
      graphics: {
        Logo: "@/components/PayloadLogo",
        Icon: "@/components/PayloadIcon",
      },
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Pages, News],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URL || `file:${path.resolve(dirname, "../payload.db")}`,
    },
  }),
  sharp,
});

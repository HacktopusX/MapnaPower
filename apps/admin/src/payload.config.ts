import path from "path";
import { fileURLToPath } from "url";
import { mongooseAdapter } from "@payloadcms/db-mongodb";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import sharp from "sharp";

import { pageBlocks } from "./blocks";
import { Media } from "./collections/Media";
import { News } from "./collections/News";
import { Pages } from "./collections/Pages";
import { Publications } from "./collections/Publications";
import { ShareholderReports } from "./collections/ShareholderReports";
import { Users } from "./collections/Users";
import { defaultDashboardLayout } from "./dashboard/defaultLayout";
import { Navigation } from "./globals/Navigation";
import { seedHomePage } from "./seed/homePage";
import { seedNavigation } from "./seed/navigation";
import { seedNews } from "./seed/news";
import { seedPublications } from "./seed/publications";
import { seedShareholderReports } from "./seed/shareholderReports";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  localization: {
    locales: [
      { label: "English", code: "en" },
      { label: "فارسی", code: "fa", rtl: true },
    ],
    defaultLocale: "en",
    fallback: true,
  },
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: "— MAPNA CMS",
    },
    dashboard: {
      defaultLayout: defaultDashboardLayout,
      widgets: [
        {
          slug: "analytics-snapshot",
          Component: "@/components/dashboard/widgets/AnalyticsSnapshotWidget",
          label: "Analytics (7d)",
          minWidth: "small",
          maxWidth: "medium",
        },
        {
          slug: "content-stats",
          Component: "@/components/dashboard/widgets/ContentStatsWidget",
          label: "Content Overview",
          minWidth: "medium",
          maxWidth: "full",
        },
        {
          slug: "forms-placeholder",
          Component: "@/components/dashboard/widgets/FormsPlaceholderWidget",
          label: "Pending Forms",
          minWidth: "x-small",
          maxWidth: "small",
        },
        {
          slug: "auctions-placeholder",
          Component: "@/components/dashboard/widgets/AuctionsPlaceholderWidget",
          label: "Active Auctions",
          minWidth: "x-small",
          maxWidth: "small",
        },
        {
          slug: "recent-content",
          Component: "@/components/dashboard/widgets/RecentContentWidget",
          label: "Recent Content",
          minWidth: "medium",
          maxWidth: "full",
        },
        {
          slug: "quick-actions",
          Component: "@/components/dashboard/widgets/QuickActionsWidget",
          label: "Quick Actions",
          minWidth: "small",
          maxWidth: "medium",
        },
      ],
    },
    components: {
      views: {
        login: {
          Component: "@/components/auth/MapnaLoginView",
        },
        analytics: {
          Component: "@/components/views/analytics/AnalyticsDashboardView",
          path: "/analytics",
          exact: true,
          meta: {
            title: "Analytics",
          },
        },
      },
      Nav: "@/components/admin/MapnaNav",
      beforeLogin: ["@/components/BeforeLogin"],
      graphics: {
        Logo: "@/components/PayloadLogo",
        Icon: "@/components/PayloadIcon",
      },
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  blocks: pageBlocks,
  collections: [Users, Media, Pages, News, Publications, ShareholderReports],
  globals: [Navigation],
  editor: lexicalEditor(),
  onInit: async (payload) => {
    await seedHomePage(payload);
    await seedNavigation(payload);
    await seedNews(payload);
    await seedPublications(payload);
    await seedShareholderReports(payload);
  },
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URL || "mongodb://127.0.0.1:27017/mapna",
  }),
  sharp,
});

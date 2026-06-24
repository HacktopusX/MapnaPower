import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/lib/seo/metadata";

export default function robots(): MetadataRoute.Robots {
  const base = getSiteUrl().toString().replace(/\/$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      // Allow AI crawlers by default so MAPNA content can be cited in AI answers.
      // Block Google-Extended below to opt out of AI training while keeping Search indexing.
      // { userAgent: "Google-Extended", disallow: "/" },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}

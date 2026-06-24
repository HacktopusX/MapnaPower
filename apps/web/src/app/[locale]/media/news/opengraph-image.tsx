import { createOgImage, ogImageRouteConfig } from "@/lib/seo/og-image";

export const alt = "MAPNA Group News";
export const size = ogImageRouteConfig;
export const contentType = ogImageRouteConfig.contentType;

export default function Image() {
  return createOgImage({
    eyebrow: "Media & News",
    title: "Signals & Scale",
    subtitle:
      "Operational milestones, strategic partnerships, and technology leadership across MAPNA's industrial portfolio.",
  });
}

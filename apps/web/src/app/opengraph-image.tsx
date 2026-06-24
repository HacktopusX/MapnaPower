import { createOgImage, ogImageRouteConfig } from "@/lib/seo/og-image";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/seo/metadata";

export const alt = `${SITE_NAME} — ${SITE_TAGLINE}`;
export const size = ogImageRouteConfig;
export const contentType = ogImageRouteConfig.contentType;

export default function Image() {
  return createOgImage({
    title: SITE_TAGLINE,
    subtitle: "Empowering tomorrow through cutting-edge technologies and advanced engineering solutions.",
  });
}

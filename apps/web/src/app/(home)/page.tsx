import type { Metadata } from "next";

import HomePageContent from "./_components/HomePageContent";
import { getHomePage } from "@/lib/cms/payload";
import {
  buildPageMetadata,
  DEFAULT_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
} from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getHomePage();
  const title =
    page?.metaTitle?.trim() ||
    page?.title?.trim() ||
    `${SITE_NAME} — ${SITE_TAGLINE}`;
  const description = page?.metaDescription?.trim() || DEFAULT_DESCRIPTION;

  return buildPageMetadata({
    title,
    description,
    path: "/",
    absoluteTitle: true,
  });
}

export default function HomePage() {
  return <HomePageContent />;
}

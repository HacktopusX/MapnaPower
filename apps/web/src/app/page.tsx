import type { Metadata } from "next";
import { draftMode } from "next/headers";

import { RenderBlocks } from "@/components/blocks/RenderBlocks";
import { StaticHomeFallback } from "@/components/blocks/StaticHomeFallback";
import { LivePreviewBlocks } from "@/components/LivePreviewBlocks";
import { StickyNav } from "@/components/StickyNav";
import { SiteFooter } from "@/components/SiteFooter";
import { getHomePage } from "@/lib/payload";
import {
  buildPageMetadata,
  DEFAULT_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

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

export default async function HomePage() {
  const { isEnabled: isPreview } = await draftMode();
  const page = await getHomePage();
  const layout = page?.layout?.filter(Boolean) ?? [];
  const fromCms = layout.length > 0;

  return (
    <>
      <StickyNav />
      {isPreview && (
        <div className="flex items-center justify-center gap-3 bg-bg-dark px-4 py-2 text-center text-xs text-white">
          <span>Live preview — changes appear as you edit</span>
          <a href="/api/draft/disable" className="font-semibold text-accent underline">
            Exit preview
          </a>
        </div>
      )}
      <main id="main-content">
        {fromCms ? (
          isPreview && page ? (
            <LivePreviewBlocks initialData={page} />
          ) : (
            <RenderBlocks blocks={layout} />
          )
        ) : (
          <StaticHomeFallback />
        )}
      </main>
      <SiteFooter />
    </>
  );
}

import { draftMode } from "next/headers";

import { RenderBlocks } from "@/components/blocks/RenderBlocks";
import { StaticHomeFallback } from "@/components/blocks/StaticHomeFallback";
import { RefreshRouteOnSave } from "./RefreshRouteOnSave";
import { StickyNav } from "@/components/StickyNav";
import { SiteFooter } from "@/components/SiteFooter";
import { getHomePage } from "@/lib/payload";

export default async function HomePage() {
  const { isEnabled: isPreview } = await draftMode();
  const page = await getHomePage();
  const layout = page?.layout?.filter(Boolean) ?? [];
  const fromCms = layout.length > 0;

  return (
    <>
      {isPreview && <RefreshRouteOnSave />}
      <StickyNav />
      {isPreview && (
        <div className="flex items-center justify-center gap-3 bg-bg-dark px-4 py-2 text-center text-xs text-white">
          <span>Live preview — unsaved drafts may appear after autosave (~1s)</span>
          <a href="/api/draft/disable" className="font-semibold text-accent underline">
            Exit preview
          </a>
        </div>
      )}
      <main id="main-content">
        {fromCms ? <RenderBlocks blocks={layout} /> : <StaticHomeFallback />}
      </main>
      <SiteFooter />
    </>
  );
}

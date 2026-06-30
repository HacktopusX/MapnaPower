import { Suspense } from "react";
import { draftMode } from "next/headers";

import type { Locale } from "@mapna/config/i18n";

import { RenderBlocks } from "@/app/_components/blocks/RenderBlocks";
import { StaticHomeFallback } from "@/app/_components/blocks/StaticHomeFallback";
import { LivePreviewBlocks } from "@/app/_components/LivePreviewBlocks";
import { getHomePage } from "@/lib/cms/payload";

type HomePageContentProps = {
  locale: Locale;
};

async function HomeContent({ preview, locale }: { preview: boolean; locale: Locale }) {
  const page = await getHomePage(locale);
  const layout = page?.layout?.filter(Boolean) ?? [];
  const fromCms = layout.length > 0;

  if (!fromCms || locale === "fa") {
    return <StaticHomeFallback locale={locale} />;
  }

  if (preview && page) {
    return <LivePreviewBlocks initialData={page} />;
  }

  return <RenderBlocks blocks={layout} />;
}

function PreviewBanner() {
  return (
    <div className="flex items-center justify-center gap-3 bg-bg-dark px-4 py-2 text-center text-xs text-white">
      <span>Live preview — changes appear as you edit</span>
      <a href="/api/draft/disable" className="font-semibold text-accent underline">
        Exit preview
      </a>
    </div>
  );
}

export default async function HomePageContent({ locale }: HomePageContentProps) {
  const { isEnabled: isPreview } = await draftMode();

  return (
    <>
      {isPreview ? <PreviewBanner /> : null}
      <Suspense fallback={<StaticHomeFallback locale={locale} />}>
        <HomeContent preview={isPreview} locale={locale} />
      </Suspense>
    </>
  );
}

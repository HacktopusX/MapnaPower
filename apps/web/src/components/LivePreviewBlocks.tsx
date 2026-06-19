"use client";

import { mergeData, ready } from "@payloadcms/live-preview";
import { useEffect, useRef, useState } from "react";

import { RenderBlocks } from "@/components/blocks/RenderBlocks";
import type { CmsPage } from "@/lib/cms-types";
import {
  isPayloadAdminMessage,
  livePreviewRequestHandler,
  payloadAdminOrigin,
} from "@/lib/livePreview";

type LivePreviewBlocksProps = {
  initialData: CmsPage;
};

/**
 * Client-side live preview: merges CMS form state from the admin iframe via postMessage.
 * Updates appear as you edit (not only after autosave).
 */
export function LivePreviewBlocks({ initialData }: LivePreviewBlocksProps) {
  const [page, setPage] = useState(initialData);
  const mergedRef = useRef(initialData);

  useEffect(() => {
    mergedRef.current = initialData;
    setPage(initialData);

    const onMessage = async (event: MessageEvent) => {
      if (!isPayloadAdminMessage(event)) return;

      const msg = event.data as {
        type?: string;
        ready?: boolean;
        collectionSlug?: string;
        globalSlug?: string;
        data?: Record<string, unknown>;
        locale?: string;
      };

      if (msg.type !== "payload-live-preview" || msg.ready) return;

      // Ignore payload-document-event (autosave/publish): client merge above
      // already reflects edits. Reloading the iframe breaks the admin handshake.

      const { collectionSlug, data, globalSlug, locale } = msg;
      if (!collectionSlug && !globalSlug) return;

      try {
        const merged = await mergeData({
          apiRoute: "/api",
          collectionSlug,
          depth: 2,
          globalSlug,
          incomingData: data ?? {},
          initialData: mergedRef.current,
          locale,
          requestHandler: livePreviewRequestHandler,
          serverURL: payloadAdminOrigin,
        });
        mergedRef.current = merged as CmsPage;
        setPage(merged as CmsPage);
      } catch (error) {
        console.warn("[live-preview] merge failed:", error);
      }
    };

    window.addEventListener("message", onMessage);
    ready({ serverURL: payloadAdminOrigin });

    return () => window.removeEventListener("message", onMessage);
  }, [initialData]);

  const layout = page.layout?.filter(Boolean) ?? [];
  if (layout.length === 0) return null;

  return <RenderBlocks blocks={layout} />;
}

"use client";

import { ready } from "@payloadcms/live-preview";
import { useCallback, useEffect, useRef } from "react";

import { isPayloadAdminMessage, payloadAdminOrigin } from "@/lib/cms/live-preview";

/**
 * SSR-only live preview refresh for routes that do not use LivePreviewBlocks.
 * Do not mount alongside LivePreviewBlocks — autosave fires payload-document-event
 * and a reload breaks the client-side preview handshake.
 */
export function RefreshRouteOnSave() {
  const hasSentReady = useRef(false);

  const refresh = useCallback(() => {
    window.location.reload();
  }, []);

  const onMessage = useCallback(
    (event: MessageEvent) => {
      const msg = event.data as { type?: string } | null;
      if (isPayloadAdminMessage(event) && msg?.type === "payload-document-event") {
        refresh();
      }
    },
    [refresh],
  );

  useEffect(() => {
    window.addEventListener("message", onMessage);

    if (!hasSentReady.current) {
      hasSentReady.current = true;
      ready({ serverURL: payloadAdminOrigin });
    }

    return () => window.removeEventListener("message", onMessage);
  }, [onMessage]);

  return null;
}

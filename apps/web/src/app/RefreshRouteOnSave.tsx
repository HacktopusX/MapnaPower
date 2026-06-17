"use client";

import { RefreshRouteOnSave as PayloadRefreshRouteOnSave } from "@payloadcms/live-preview-react";
import { useRouter } from "next/navigation";

const payloadServerURL =
  process.env.NEXT_PUBLIC_PAYLOAD_URL ?? "http://localhost:3001";

export function RefreshRouteOnSave() {
  const router = useRouter();

  return (
    <PayloadRefreshRouteOnSave
      refresh={() => router.refresh()}
      serverURL={payloadServerURL}
    />
  );
}

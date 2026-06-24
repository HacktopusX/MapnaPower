import type { CollectionPopulationRequestHandler } from "@payloadcms/live-preview";

/** Payload admin origin — must match the URL you use to open the CMS. */
export const payloadAdminOrigin = (
  process.env.NEXT_PUBLIC_PAYLOAD_URL ??
  process.env.NEXT_PUBLIC_PAYLOAD_ADMIN_URL ??
  "http://localhost:3001"
).replace(/\/$/, "");

function isLoopbackHost(hostname: string): boolean {
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "[::1]" ||
    hostname.endsWith(".local")
  );
}

/** Accept postMessage from Payload admin even when hostname differs (localhost vs 127.0.0.1 vs WSL IP). */
export function isPayloadAdminMessage(event: MessageEvent): boolean {
  if (!event.data || typeof event.data !== "object") return false;

  const type = (event.data as { type?: string }).type;
  if (type !== "payload-live-preview" && type !== "payload-document-event") {
    return false;
  }

  const origin = event.origin.replace(/\/$/, "");
  if (origin === payloadAdminOrigin) return true;

  try {
    const originUrl = new URL(origin);
    const adminUrl = new URL(payloadAdminOrigin);
    return (
      isLoopbackHost(originUrl.hostname) &&
      isLoopbackHost(adminUrl.hostname) &&
      originUrl.port === adminUrl.port
    );
  } catch {
    return false;
  }
}

/** Same-origin proxy so the iframe can merge live preview data without cross-origin CORS. */
export const livePreviewRequestHandler: CollectionPopulationRequestHandler = async ({
  data,
  endpoint,
}: {
  apiPath: string;
  data: Record<string, unknown>;
  endpoint: string;
  serverURL: string;
}) => {
  const params = new URLSearchParams({ endpoint });
  return fetch(`/api/cms/live-preview?${params}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
};

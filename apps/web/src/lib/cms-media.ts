import type { CmsMedia } from "./cms-types";

const PAYLOAD_URL = process.env.NEXT_PUBLIC_PAYLOAD_URL ?? "http://localhost:3001";

export function resolveMediaUrl(
  media: CmsMedia | string | number | null | undefined,
): string | undefined {
  if (!media || typeof media === "string" || typeof media === "number") return undefined;
  const url = media.url;
  if (!url) return undefined;
  if (url.startsWith("http")) return url;
  return `${PAYLOAD_URL.replace(/\/$/, "")}${url.startsWith("/") ? url : `/${url}`}`;
}

export { picsumUrl } from "./images";

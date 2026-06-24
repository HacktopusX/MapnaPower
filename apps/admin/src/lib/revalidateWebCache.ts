import { CMS_TAGS } from "@mapna/config/cms-cache-tags";

const WEB_URL =
  process.env.NEXT_PUBLIC_WEB_URL ?? process.env.WEB_URL ?? "http://localhost:3000";

const REVALIDATE_SECRET = process.env.REVALIDATE_SECRET;
const REVALIDATE_TIMEOUT_MS = 3_000;

export async function revalidateWebTags(tags: string[]): Promise<void> {
  const uniqueTags = [...new Set(tags.filter(Boolean))];

  if (!REVALIDATE_SECRET) {
    console.warn("[revalidate] REVALIDATE_SECRET is not set — skipping web cache invalidation.");
    return;
  }

  if (uniqueTags.length === 0) {
    return;
  }

  try {
    const res = await fetch(`${WEB_URL}/api/revalidate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-revalidate-secret": REVALIDATE_SECRET,
      },
      body: JSON.stringify({ tags: uniqueTags }),
      signal: AbortSignal.timeout(REVALIDATE_TIMEOUT_MS),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.warn(
        `[revalidate] Web cache invalidation failed: ${res.status} ${res.statusText}${detail ? ` — ${detail}` : ""}`,
      );
    }
  } catch (error) {
    if ((error as Error).name === "TimeoutError") {
      console.warn(`[revalidate] Web cache invalidation timed out after ${REVALIDATE_TIMEOUT_MS}ms`);
      return;
    }
    console.warn("[revalidate] Web cache invalidation error:", error);
  }
}

/** Fire-and-forget — never block CMS saves on public-site revalidation latency. */
export function queueRevalidateWebTags(tags: string[]): void {
  void revalidateWebTags(tags);
}

export function shouldRevalidatePublishedDoc(
  doc: Record<string, unknown>,
  previousDoc?: Record<string, unknown> | null,
): boolean {
  const isPublished = doc._status === "published" || doc.status === "published";
  const wasPublished =
    previousDoc?._status === "published" || previousDoc?.status === "published";

  return isPublished || wasPublished;
}

export { CMS_TAGS };

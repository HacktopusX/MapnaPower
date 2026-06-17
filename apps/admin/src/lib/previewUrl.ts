/**
 * Builds the public-site draft URL that enables Next.js Draft Mode.
 * Used by Pages → Preview and Live Preview iframe.
 */
export function buildPagePreviewUrl(
  doc: { slug?: string | null } | null | undefined,
): string | null {
  const slug = doc?.slug;
  if (!slug) return null;

  const webUrl = (process.env.NEXT_PUBLIC_WEB_URL ?? "http://localhost:3000").replace(
    /\/$/,
    "",
  );
  const secret = process.env.PAYLOAD_SECRET;
  if (!secret) {
    console.warn("[preview] PAYLOAD_SECRET is not set — preview URLs will not work.");
    return null;
  }

  const path = slug === "home" ? "/" : `/${slug}`;
  const params = new URLSearchParams({
    slug: path,
    secret,
  });

  return `${webUrl}/api/draft?${params.toString()}`;
}

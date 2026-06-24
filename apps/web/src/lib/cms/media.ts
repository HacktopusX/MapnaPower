import type { CmsMedia, CmsNews, CmsPublication } from "./types";
import { picsumUrl } from "../assets/images";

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

export function resolveNewsFeaturedImageUrl(
  article: Pick<CmsNews, "slug" | "featuredImage">,
  width: number,
  height: number,
): string {
  return resolveMediaUrl(article.featuredImage) ?? picsumUrl(article.slug, width, height);
}

export function buildNewsImageBySlug(
  articles: CmsNews[],
  width: number,
  height: number,
): Record<string, string> {
  return Object.fromEntries(
    articles.map((article) => [article.slug, resolveNewsFeaturedImageUrl(article, width, height)]),
  );
}

export function resolvePublicationFeaturedImageUrl(
  publication: Pick<CmsPublication, "slug" | "featuredImage">,
  width: number,
  height: number,
): string {
  return resolveMediaUrl(publication.featuredImage) ?? picsumUrl(publication.slug, width, height);
}

export function buildPublicationImageBySlug(
  publications: CmsPublication[],
  width: number,
  height: number,
): Record<string, string> {
  return Object.fromEntries(
    publications.map((publication) => [
      publication.slug,
      resolvePublicationFeaturedImageUrl(publication, width, height),
    ]),
  );
}

export { picsumUrl } from "../assets/images";

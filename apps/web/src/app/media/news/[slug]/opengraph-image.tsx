import { createOgImage, ogImageRouteConfig } from "@/lib/seo/og-image";
import { getArticleBySlug } from "@/lib/content/media/news";

export const alt = "MAPNA Group news article";
export const size = ogImageRouteConfig;
export const contentType = ogImageRouteConfig.contentType;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function Image({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return createOgImage({
      eyebrow: "Media & News",
      title: "News",
      subtitle: "MAPNA Group announcements and milestones.",
    });
  }

  return createOgImage({
    eyebrow: article.category,
    title: article.title,
    subtitle: article.excerpt,
  });
}

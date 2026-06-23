import type { Payload } from "payload";

import { DEFAULT_BREAKING_SLUGS, DEFAULT_NEWS } from "./defaultNews";

type SeedOptions = {
  /** Upsert all default articles and reset breaking-news flags to seed defaults. */
  force?: boolean;
};

function articleData(article: (typeof DEFAULT_NEWS)[number]) {
  return {
    title: article.title,
    slug: article.slug,
    category: article.category,
    excerpt: article.excerpt,
    publishedAt: article.publishedAt,
    status: "published" as const,
    breakingNewsOnToast: article.breakingNewsOnToast ?? false,
    toastTag: article.toastTag ?? "Breaking News",
  };
}

export async function seedNews(payload: Payload, options: SeedOptions = {}): Promise<number> {
  let changed = 0;

  for (const article of DEFAULT_NEWS) {
    const existing = await payload.find({
      collection: "news",
      where: { slug: { equals: article.slug } },
      limit: 1,
      overrideAccess: true,
    });

    const doc = existing.docs[0];

    if (doc && !options.force) {
      continue;
    }

    const data = articleData(article);

    if (doc) {
      await payload.update({
        collection: "news",
        id: doc.id,
        data,
        overrideAccess: true,
      });
    } else {
      await payload.create({
        collection: "news",
        data,
        overrideAccess: true,
      });
    }

    changed += 1;
  }

  if (options.force) {
    const breaking = await payload.find({
      collection: "news",
      where: { breakingNewsOnToast: { equals: true } },
      limit: 100,
      overrideAccess: true,
    });

    const defaultBreaking = new Set(DEFAULT_BREAKING_SLUGS);

    for (const doc of breaking.docs) {
      const shouldBeBreaking = defaultBreaking.has(String(doc.slug));
      if (doc.breakingNewsOnToast !== shouldBeBreaking) {
        await payload.update({
          collection: "news",
          id: doc.id,
          data: { breakingNewsOnToast: shouldBeBreaking },
          overrideAccess: true,
        });
        changed += 1;
      }
    }
  }

  return changed;
}

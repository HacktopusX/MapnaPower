import type { Payload } from "payload";

import { DEFAULT_PUBLICATIONS } from "./defaultPublications";

type SeedOptions = {
  force?: boolean;
};

function publicationData(publication: (typeof DEFAULT_PUBLICATIONS)[number]) {
  return {
    title: publication.title,
    slug: publication.slug,
    category: publication.category,
    excerpt: publication.excerpt,
    publishedAt: publication.publishedAt,
    authorName: publication.authorName ?? "MAPNA Group",
    readMinutes: publication.readMinutes ?? 5,
    featured: publication.featured ?? false,
    tags: publication.tags?.map((label) => ({ label })) ?? [],
    status: "published" as const,
  };
}

export async function seedPublications(
  payload: Payload,
  options: SeedOptions = {},
): Promise<number> {
  let changed = 0;

  for (const publication of DEFAULT_PUBLICATIONS) {
    const existing = await payload.find({
      collection: "publications",
      where: { slug: { equals: publication.slug } },
      limit: 1,
      overrideAccess: true,
    });

    const doc = existing.docs[0];

    if (doc && !options.force) {
      continue;
    }

    const data = publicationData(publication);

    if (doc) {
      await payload.update({
        collection: "publications",
        id: doc.id,
        data,
        overrideAccess: true,
      });
    } else {
      await payload.create({
        collection: "publications",
        data,
        overrideAccess: true,
      });
    }

    changed += 1;
  }

  return changed;
}

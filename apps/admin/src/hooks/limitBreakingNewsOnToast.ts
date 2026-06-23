import type { CollectionBeforeChangeHook } from "payload";

import { MAX_BREAKING_NEWS_ON_TOAST } from "../lib/breakingNewsLimit";

export const limitBreakingNewsOnToast: CollectionBeforeChangeHook = async ({
  data,
  req,
  operation,
  originalDoc,
}) => {
  if (!data?.breakingNewsOnToast) {
    return data;
  }

  const currentId =
    operation === "update" && originalDoc?.id != null ? String(originalDoc.id) : null;

  const existing = await req.payload.find({
    collection: "news",
    where: {
      and: [
        { breakingNewsOnToast: { equals: true } },
        ...(currentId ? [{ id: { not_equals: currentId } }] : []),
      ],
    },
    limit: MAX_BREAKING_NEWS_ON_TOAST,
    overrideAccess: true,
  });

  if (existing.totalDocs >= MAX_BREAKING_NEWS_ON_TOAST) {
    throw new Error(
      `Maximum ${MAX_BREAKING_NEWS_ON_TOAST} articles can be marked as breaking news on the homepage toast. Turn off another article first.`,
    );
  }

  return data;
};

import type { CollectionBeforeChangeHook } from "payload";

export const ensureSingleFeaturedPublication: CollectionBeforeChangeHook = async ({
  data,
  req,
  operation,
  originalDoc,
  context,
}) => {
  if (context.skipFeaturedHook || !data?.featured) {
    return data;
  }

  const currentId =
    operation === "update" && originalDoc?.id != null ? String(originalDoc.id) : null;

  const existing = await req.payload.find({
    collection: "publications",
    where: {
      and: [
        { featured: { equals: true } },
        ...(currentId ? [{ id: { not_equals: currentId } }] : []),
      ],
    },
    limit: 50,
    overrideAccess: true,
  });

  for (const doc of existing.docs) {
    await req.payload.update({
      collection: "publications",
      id: doc.id,
      data: { featured: false },
      req,
      context: { skipFeaturedHook: true },
    });
  }

  return data;
};

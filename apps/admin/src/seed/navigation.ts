import type { Payload } from "payload";

import { DEFAULT_NAVIGATION_ITEMS } from "./defaultNavigation";

type SeedOptions = {
  /** Replace existing navigation even when items are already saved. */
  force?: boolean;
};

export async function seedNavigation(payload: Payload, options: SeedOptions = {}): Promise<boolean> {
  const existing = await payload.findGlobal({
    slug: "navigation",
    depth: 0,
    overrideAccess: true,
  });

  const hasItems =
    Array.isArray(existing.items) && existing.items.length > 0;

  if (hasItems && !options.force) {
    return false;
  }

  await payload.updateGlobal({
    slug: "navigation",
    data: {
      items: DEFAULT_NAVIGATION_ITEMS,
    },
    overrideAccess: true,
  });

  return true;
}

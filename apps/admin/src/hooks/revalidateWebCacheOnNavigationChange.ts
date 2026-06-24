import type { GlobalAfterChangeHook } from "payload";

import { CMS_TAGS, queueRevalidateWebTags } from "../lib/revalidateWebCache";

export const revalidateWebCacheOnNavigationChange: GlobalAfterChangeHook = async ({ doc }) => {
  queueRevalidateWebTags([CMS_TAGS.navigation]);
  return doc;
};

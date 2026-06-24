import type { GlobalAfterChangeHook } from "payload";

import { cmsTagsForAllLocales, CMS_TAGS } from "@mapna/config/cms-cache-tags";

import { queueRevalidateWebTags } from "../lib/revalidateWebCache";

export const revalidateWebCacheOnNavigationChange: GlobalAfterChangeHook = async ({ doc }) => {
  queueRevalidateWebTags(cmsTagsForAllLocales(CMS_TAGS.navigation()));
  return doc;
};

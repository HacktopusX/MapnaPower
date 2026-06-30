import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from "payload";

import { cmsTagsForAllLocales, CMS_TAGS } from "@mapna/config/cms-cache-tags";

import {
  queueRevalidateWebTags,
  shouldRevalidatePublishedDoc,
} from "../lib/revalidateWebCache";

function pageTags(slug: string | null | undefined): string[] {
  if (!slug) return [];
  return cmsTagsForAllLocales(CMS_TAGS.page(slug));
}

export const revalidateWebCacheOnPageChange: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
}) => {
  if (!shouldRevalidatePublishedDoc(doc, previousDoc)) {
    return doc;
  }

  const slug = typeof doc.slug === "string" ? doc.slug : null;
  queueRevalidateWebTags(pageTags(slug));
  return doc;
};

export const revalidateWebCacheOnPageDelete: CollectionAfterDeleteHook = async ({ doc }) => {
  const slug = typeof doc.slug === "string" ? doc.slug : null;
  queueRevalidateWebTags(pageTags(slug));
  return doc;
};

export const revalidateWebCacheOnNewsChange: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
}) => {
  if (!shouldRevalidatePublishedDoc(doc, previousDoc)) {
    return doc;
  }

  const slug = typeof doc.slug === "string" ? doc.slug : null;
  const tags: string[] = cmsTagsForAllLocales(CMS_TAGS.news()).concat(
    cmsTagsForAllLocales(CMS_TAGS.newsList()),
  );

  if (slug) {
    tags.push(...cmsTagsForAllLocales(CMS_TAGS.newsSlug(slug)));
  }

  if (doc.breakingNewsOnToast) {
    tags.push(...cmsTagsForAllLocales(CMS_TAGS.newsBreaking()));
  }

  queueRevalidateWebTags(tags);
  return doc;
};

export const revalidateWebCacheOnNewsDelete: CollectionAfterDeleteHook = async ({ doc }) => {
  const slug = typeof doc.slug === "string" ? doc.slug : null;
  const tags: string[] = cmsTagsForAllLocales(CMS_TAGS.news())
    .concat(cmsTagsForAllLocales(CMS_TAGS.newsList()))
    .concat(cmsTagsForAllLocales(CMS_TAGS.newsBreaking()));

  if (slug) {
    tags.push(...cmsTagsForAllLocales(CMS_TAGS.newsSlug(slug)));
  }

  queueRevalidateWebTags(tags);
  return doc;
};

export const revalidateWebCacheOnPublicationChange: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
}) => {
  if (!shouldRevalidatePublishedDoc(doc, previousDoc)) {
    return doc;
  }

  const slug = typeof doc.slug === "string" ? doc.slug : null;
  const tags: string[] = cmsTagsForAllLocales(CMS_TAGS.publications()).concat(
    cmsTagsForAllLocales(CMS_TAGS.publicationsList()),
  );

  if (slug) {
    tags.push(...cmsTagsForAllLocales(CMS_TAGS.publicationSlug(slug)));
  }

  queueRevalidateWebTags(tags);
  return doc;
};

export const revalidateWebCacheOnPublicationDelete: CollectionAfterDeleteHook = async ({ doc }) => {
  const slug = typeof doc.slug === "string" ? doc.slug : null;
  const tags: string[] = cmsTagsForAllLocales(CMS_TAGS.publications()).concat(
    cmsTagsForAllLocales(CMS_TAGS.publicationsList()),
  );

  if (slug) {
    tags.push(...cmsTagsForAllLocales(CMS_TAGS.publicationSlug(slug)));
  }

  queueRevalidateWebTags(tags);
  return doc;
};

export const revalidateWebCacheOnShareholderReportChange: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
}) => {
  if (!shouldRevalidatePublishedDoc(doc, previousDoc)) {
    return doc;
  }

  const slug = typeof doc.slug === "string" ? doc.slug : null;
  const tags: string[] = [
    CMS_TAGS.shareholderReports,
    CMS_TAGS.shareholderReportsList,
  ];

  if (slug) {
    tags.push(CMS_TAGS.shareholderReportSlug(slug));
  }

  if (typeof doc.category === "string") {
    tags.push(CMS_TAGS.shareholderReportsCategory(doc.category));
  }

  queueRevalidateWebTags(tags);
  return doc;
};

export const revalidateWebCacheOnShareholderReportDelete: CollectionAfterDeleteHook = async ({
  doc,
}) => {
  const slug = typeof doc.slug === "string" ? doc.slug : null;
  const tags: string[] = [
    CMS_TAGS.shareholderReports,
    CMS_TAGS.shareholderReportsList,
  ];

  if (slug) {
    tags.push(CMS_TAGS.shareholderReportSlug(slug));
  }

  if (typeof doc.category === "string") {
    tags.push(CMS_TAGS.shareholderReportsCategory(doc.category));
  }

  queueRevalidateWebTags(tags);
  return doc;
};

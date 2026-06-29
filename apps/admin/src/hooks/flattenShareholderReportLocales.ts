import type { CollectionAfterReadHook } from "payload";

import { resolveLocalizedString, type LocalizedValue } from "@/lib/resolveLocalizedString";

const LOCALIZED_TEXT_FIELDS = [
  "title",
  "slug",
  "description",
  "fileSizeLabel",
  "metaTitle",
  "metaDescription",
] as const;

function flattenLocalizedField(value: unknown): unknown {
  if (value == null) return value;
  if (typeof value === "string") return value;

  if (typeof value === "object" && ("en" in value || "fa" in value)) {
    return resolveLocalizedString(value as LocalizedValue);
  }

  return value;
}

export const flattenShareholderReportLocales: CollectionAfterReadHook = ({ doc }) => {
  for (const field of LOCALIZED_TEXT_FIELDS) {
    if (field in doc) {
      doc[field] = flattenLocalizedField(doc[field]) as never;
    }
  }

  return doc;
};

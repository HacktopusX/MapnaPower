import type { GlobalAfterReadHook } from "payload";

import { resolveLocalizedString, type LocalizedValue } from "@/lib/resolveLocalizedString";

function flatten(value: unknown): unknown {
  if (value == null) return value;
  if (typeof value === "string") return value;

  if (typeof value === "object" && ("en" in value || "fa" in value)) {
    return resolveLocalizedString(value as LocalizedValue);
  }

  return value;
}

function flattenRecord(record: Record<string, unknown>): Record<string, unknown> {
  const next: Record<string, unknown> = { ...record };

  for (const key of ["label", "href", "title", "slug", "path", "imageAlt", "imageUrl", "alt"]) {
    if (key in next) {
      next[key] = flatten(next[key]);
    }
  }

  if (next.page && typeof next.page === "object") {
    next.page = flattenRecord(next.page as Record<string, unknown>);
  }

  if (Array.isArray(next.links)) {
    next.links = next.links.map((link) =>
      link && typeof link === "object" ? flattenRecord(link as Record<string, unknown>) : link,
    );
  }

  return next;
}

export const flattenNavigationLocales: GlobalAfterReadHook = ({ doc }) => {
  if (!Array.isArray(doc.items)) {
    return doc;
  }

  doc.items = doc.items.map((item: Record<string, unknown>) => {
    const nextItem = flattenRecord(item);

    if (Array.isArray(item.columns)) {
      nextItem.columns = item.columns.map((column) =>
        column && typeof column === "object"
          ? flattenRecord(column as Record<string, unknown>)
          : column,
      );
    }

    return nextItem;
  }) as typeof doc.items;

  return doc;
};

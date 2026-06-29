"use client";

import { useRowLabel } from "@payloadcms/ui";

import { resolveLocalizedString, type LocalizedValue } from "@/lib/resolveLocalizedString";

type FieldRowLabelProps = {
  fieldName?: string;
  fallback?: string;
};

export function FieldRowLabel({
  fieldName = "label",
  fallback = "Item",
}: FieldRowLabelProps) {
  const { data, rowNumber } = useRowLabel<Record<string, unknown>>();
  const raw = data?.[fieldName] as LocalizedValue | undefined;
  const text = resolveLocalizedString(raw);

  if (text) {
    return <span>{text}</span>;
  }

  if (fieldName === "label") {
    const href = resolveLocalizedString(data?.href as LocalizedValue);
    if (href) {
      return <span>{href}</span>;
    }
  }

  return (
    <span>
      {fallback} {rowNumber}
    </span>
  );
}

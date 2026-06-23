"use client";

import { useRowLabel } from "@payloadcms/ui";

type FieldRowLabelProps = {
  fieldName?: string;
  fallback?: string;
};

export function FieldRowLabel({
  fieldName = "label",
  fallback = "Item",
}: FieldRowLabelProps) {
  const { data, rowNumber } = useRowLabel<Record<string, unknown>>();
  const raw = data?.[fieldName];
  const text = typeof raw === "string" ? raw.trim() : "";

  if (text) {
    return <span>{text}</span>;
  }

  if (fieldName === "label" && typeof data?.href === "string" && data.href.trim()) {
    return <span>{data.href.trim()}</span>;
  }

  return (
    <span>
      {fallback} {rowNumber}
    </span>
  );
}

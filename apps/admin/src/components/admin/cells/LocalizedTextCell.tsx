"use client";

import { resolveLocalizedString, type LocalizedValue } from "@/lib/resolveLocalizedString";

type LocalizedTextCellProps = {
  cellData?: LocalizedValue;
};

export function LocalizedTextCell({ cellData }: LocalizedTextCellProps) {
  return <span>{resolveLocalizedString(cellData)}</span>;
}

export type LocalizedValue =
  | string
  | number
  | boolean
  | {
      en?: string | null;
      fa?: string | null;
      [key: string]: string | null | undefined;
    }
  | null
  | undefined;

export function resolveLocalizedString(value: LocalizedValue): string {
  if (value == null) return "";

  if (typeof value === "string") {
    return value.trim();
  }

  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }

  if (typeof value === "object") {
    const localized =
      value.en ??
      value.fa ??
      Object.values(value).find((entry) => typeof entry === "string" && entry.trim());
    return typeof localized === "string" ? localized.trim() : "";
  }

  return "";
}

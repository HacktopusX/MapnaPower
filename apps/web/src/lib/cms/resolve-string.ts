export type LocalizedValue =
  | string
  | {
      en?: string | null;
      fa?: string | null;
      [key: string]: string | null | undefined;
    }
  | null
  | undefined;

export type AppLocale = "en" | "fa";

export function resolveCmsString(
  value: LocalizedValue,
  locale: AppLocale = "en",
): string {
  if (value == null) return "";

  if (typeof value === "string") {
    return value.trim();
  }

  if (typeof value === "object") {
    const localized =
      value[locale] ?? value.en ?? value.fa ?? Object.values(value).find((v) => typeof v === "string");
    return typeof localized === "string" ? localized.trim() : "";
  }

  return String(value).trim();
}

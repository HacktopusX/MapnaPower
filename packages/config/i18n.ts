/** Shared locale configuration for web + admin. */
export const LOCALES = ["en", "fa"] as const;

export type Locale = (typeof LOCALES)[number];

/** Default public locale — English until FA content is fully translated. */
export const DEFAULT_LOCALE: Locale = "en";

/** CMS fallback when a locale has no translation yet. */
export const FALLBACK_LOCALE: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function isRtlLocale(locale: string): boolean {
  return locale === "fa";
}

export function openGraphLocale(locale: Locale): string {
  return locale === "fa" ? "fa_IR" : "en_US";
}

/** Prefix a public path with the locale segment when not the default locale. */
export function localizePath(path: string, locale: Locale): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) return normalized;
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

export const HREFLANG_BY_LOCALE: Record<Locale, string> = {
  en: "en",
  fa: "fa-IR",
};

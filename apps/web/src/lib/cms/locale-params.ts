import { FALLBACK_LOCALE, type Locale } from "@mapna/config/i18n";

/** Append Payload locale + fallback query params for localized collections/globals. */
export function cmsLocaleParams(locale: Locale, params: Record<string, string> = {}) {
  const search = new URLSearchParams(params);
  search.set("locale", locale);
  if (locale !== FALLBACK_LOCALE) {
    search.set("fallback-locale", FALLBACK_LOCALE);
  }
  return search;
}

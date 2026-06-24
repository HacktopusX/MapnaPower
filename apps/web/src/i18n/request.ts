import { getRequestConfig } from "next-intl/server";

import { DEFAULT_LOCALE, isLocale } from "@mapna/config/i18n";

import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale =
    requested && isLocale(requested) && routing.locales.includes(requested)
      ? requested
      : DEFAULT_LOCALE;

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});

import { defineRouting } from "next-intl/routing";

import { DEFAULT_LOCALE, LOCALES } from "@mapna/config/i18n";

export const routing = defineRouting({
  locales: [...LOCALES],
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: "as-needed",
});

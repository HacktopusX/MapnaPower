import { DEFAULT_LOCALE, type Locale } from "@mapna/config/i18n";

import en from "../../../messages/en.json";
import fa from "../../../messages/fa.json";

const catalogs = { en, fa } as const;

export type AppMessages = (typeof catalogs)["en"];

export function getMessages(locale: Locale): AppMessages {
  return catalogs[locale] ?? catalogs[DEFAULT_LOCALE];
}

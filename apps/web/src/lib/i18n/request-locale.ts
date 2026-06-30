import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import type { Locale } from "@mapna/config/i18n";

import { routing } from "@/i18n/routing";

/** Validates locale and registers it for next-intl server APIs in this render pass. */
export function ensureRequestLocale(rawLocale: string): Locale {
  if (!hasLocale(routing.locales, rawLocale)) {
    notFound();
  }

  setRequestLocale(rawLocale);
  return rawLocale;
}

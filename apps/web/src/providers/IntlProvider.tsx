"use client";

import { NextIntlClientProvider } from "next-intl";

import type { Locale } from "@mapna/config/i18n";

type IntlProviderProps = {
  children: React.ReactNode;
  locale: Locale;
  messages: Record<string, unknown>;
};

export function IntlProvider({ children, locale, messages }: IntlProviderProps) {
  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}

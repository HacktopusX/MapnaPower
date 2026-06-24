import { getLocale } from "next-intl/server";

import type { Locale } from "@mapna/config/i18n";

import { NavBar } from "./NavBar";

export async function NavBarLoader() {
  const locale = (await getLocale()) as Locale;
  return <NavBar locale={locale} />;
}

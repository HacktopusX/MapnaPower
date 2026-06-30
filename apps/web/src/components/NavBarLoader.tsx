import type { Locale } from "@mapna/config/i18n";

import { NavBar } from "./NavBar";

type NavBarLoaderProps = {
  locale: Locale;
};

export async function NavBarLoader({ locale }: NavBarLoaderProps) {
  return <NavBar locale={locale} />;
}

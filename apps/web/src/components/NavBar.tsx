import { getNavigationItems } from "@/lib/navigation/resolver";
import type { Locale } from "@mapna/config/i18n";

import { StickyNav } from "./StickyNav";

type NavBarProps = {
  locale: Locale;
};

export async function NavBar({ locale }: NavBarProps) {
  const items = await getNavigationItems(locale);

  return <StickyNav items={items} />;
}

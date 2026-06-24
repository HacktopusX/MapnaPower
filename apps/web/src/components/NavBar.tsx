import { getNavigationItems } from "@/lib/navigation/resolver";

import { StickyNav } from "./StickyNav";

export async function NavBar() {
  const items = await getNavigationItems();

  return <StickyNav items={items} />;
}

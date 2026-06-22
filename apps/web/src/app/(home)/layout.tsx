import { SiteFooter } from "@/components/SiteFooter";
import { StickyNav } from "@/components/StickyNav";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <StickyNav />
      <main id="main-content">{children}</main>
      <SiteFooter />
    </>
  );
}

import { SiteFooter } from "@/components/SiteFooter";
import { NavBar } from "@/components/NavBar";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <NavBar />
      <main id="main-content">{children}</main>
      <SiteFooter />
    </>
  );
}

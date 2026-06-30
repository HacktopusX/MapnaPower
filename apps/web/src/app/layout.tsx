import type { Metadata } from "next";

import { getSiteUrl } from "@/lib/seo/metadata";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}

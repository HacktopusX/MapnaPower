import type { Metadata } from "next";
import { Inter, Montserrat, Vazirmatn } from "next/font/google";
import { UmamiAnalytics } from "@/components/UmamiAnalytics";
import { LocaleProvider } from "@/providers/LocaleProvider";
import "@mapna/ui/globals.css";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MAPNA Group — Engineering Progress",
  description:
    "MAPNA Group — empowering tomorrow through cutting-edge technologies and advanced engineering solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${montserrat.variable} ${inter.variable} ${vazirmatn.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-bg-dark text-text-primary">
        <LocaleProvider>
          <UmamiAnalytics />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[2000] focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to content
          </a>
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";

import { ensureRequestLocale } from "@/lib/i18n/request-locale";

import HomePageContent from "./_components/HomePageContent";
import { generateMetadata as resolveMetadata } from "./index";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = ensureRequestLocale((await params).locale);
  return resolveMetadata(locale);
}

export default async function HomePage({ params }: PageProps) {
  const locale = ensureRequestLocale((await params).locale);
  return <HomePageContent locale={locale} />;
}

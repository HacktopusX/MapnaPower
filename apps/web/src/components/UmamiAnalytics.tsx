"use client";

import Script from "next/script";
import { useEffect } from "react";
import { useLocale } from "@/providers/LocaleProvider";

const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
const scriptUrl = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL;

export function UmamiAnalytics() {
  const { locale } = useLocale();

  useEffect(() => {
    if (!websiteId) return;
    window.umami?.track("locale_view", { locale });
  }, [locale]);

  if (!websiteId || !scriptUrl) return null;

  return (
    <Script
      defer
      src={scriptUrl}
      data-website-id={websiteId}
      strategy="afterInteractive"
    />
  );
}

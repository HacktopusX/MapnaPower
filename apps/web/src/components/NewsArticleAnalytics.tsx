"use client";

import { useNewsArticleAnalytics } from "@/hooks/useNewsArticleAnalytics";

type NewsArticleAnalyticsProps = {
  slug: string;
  category: string;
};

export function NewsArticleAnalytics({ slug, category }: NewsArticleAnalyticsProps) {
  useNewsArticleAnalytics({ slug, category });
  return null;
}

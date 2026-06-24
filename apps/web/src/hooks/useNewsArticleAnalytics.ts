"use client";

import { useEffect, useRef } from "react";

const MIN_DWELL_SEC = 3;
const SCROLL_MILESTONES = [25, 50, 75, 100] as const;

type UseNewsArticleAnalyticsOptions = {
  slug: string;
  category: string;
};

export function useNewsArticleAnalytics({ slug, category }: UseNewsArticleAnalyticsOptions) {
  const viewTracked = useRef(false);
  const startMs = useRef(0);
  const maxScrollPct = useRef(0);
  const scrollMilestonesSent = useRef(new Set<number>());
  const engagementSent = useRef(false);

  useEffect(() => {
    viewTracked.current = false;
    startMs.current = Date.now();
    maxScrollPct.current = 0;
    scrollMilestonesSent.current = new Set();
    engagementSent.current = false;
  }, [slug]);

  useEffect(() => {
    if (!slug) return;

    if (!viewTracked.current) {
      viewTracked.current = true;
      window.umami?.track("news_view", { slug, category });
    }

    const updateScrollDepth = () => {
      const { scrollHeight, clientHeight } = document.documentElement;
      const scrollable = scrollHeight - clientHeight;
      const pct =
        scrollable <= 0
          ? 100
          : Math.min(100, Math.round((window.scrollY / scrollable) * 100));

      maxScrollPct.current = Math.max(maxScrollPct.current, pct);

      for (const milestone of SCROLL_MILESTONES) {
        if (pct >= milestone && !scrollMilestonesSent.current.has(milestone)) {
          scrollMilestonesSent.current.add(milestone);
          window.umami?.track("news_scroll", { slug, scroll_pct: milestone });
        }
      }
    };

    const sendEngagement = () => {
      if (engagementSent.current || startMs.current === 0) return;

      const dwellSec = Math.round((Date.now() - startMs.current) / 1000);
      if (dwellSec < MIN_DWELL_SEC) return;

      engagementSent.current = true;
      window.umami?.track("news_engagement", {
        slug,
        dwell_sec: dwellSec,
        scroll_pct: maxScrollPct.current,
      });
    };

    updateScrollDepth();
    window.addEventListener("scroll", updateScrollDepth, { passive: true });

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        sendEngagement();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pagehide", sendEngagement);

    return () => {
      window.removeEventListener("scroll", updateScrollDepth);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pagehide", sendEngagement);
      sendEngagement();
    };
  }, [slug, category]);
}

"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { resolveNewsFeaturedImageUrl } from "@/lib/cms/media";
import type { CmsNews } from "@/lib/cms/types";
import { formatNewsDate } from "@/lib/content/media/news";

const DOCK_COLLAPSED_KEY = "mapna-breaking-news-dock-collapsed";

export type BreakingNewsDockProps = {
  articles: CmsNews[];
};

function formatPublishedDate(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return formatNewsDate(iso.slice(0, 10));
}

function readDockCollapsed(): boolean {
  try {
    return window.localStorage.getItem(DOCK_COLLAPSED_KEY) === "1";
  } catch {
    return false;
  }
}

function writeDockCollapsed(collapsed: boolean) {
  try {
    if (collapsed) {
      window.localStorage.setItem(DOCK_COLLAPSED_KEY, "1");
    } else {
      window.localStorage.removeItem(DOCK_COLLAPSED_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

function useMobileDock() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 640px)");
    const sync = () => setIsMobile(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return isMobile;
}

function ChevronIcon({ direction }: { direction: "up" | "down" | "left" | "right" }) {
  const paths = {
    up: "M3 9L7 5L11 9",
    down: "M3 5L7 9L11 5",
    left: "M9 3L5 7L9 11",
    right: "M5 3L9 7L5 11",
  };

  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d={paths[direction]}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function shortenToastTag(tag: string): string {
  return tag.toLowerCase() === "breaking news" ? "Breaking" : tag;
}

function BreakingNewsCard({ article }: { article: CmsNews }) {
  const href = `/media/news/${article.slug}`;
  const tag = article.toastTag?.trim() || "Breaking News";
  const tagDisplay = shortenToastTag(tag);
  const imageUrl = resolveNewsFeaturedImageUrl(article, 120, 90);
  const publishedLabel = formatPublishedDate(article.publishedAt);

  return (
    <div className="breaking-news-toast-inner">
      <div className="breaking-news-toast-media">
        <Image src={imageUrl} alt="" fill className="object-cover" sizes="96px" />
        <span className="breaking-news-toast-tag">{tagDisplay}</span>
      </div>

      <div className="breaking-news-toast-body">
        {publishedLabel && (
          <time className="breaking-news-toast-date" dateTime={article.publishedAt ?? undefined}>
            {publishedLabel}
          </time>
        )}
        <h2 className="breaking-news-toast-title">
          <Link href={href} className="breaking-news-toast-link">
            {article.title}
          </Link>
        </h2>
        {article.excerpt && <p className="breaking-news-toast-excerpt">{article.excerpt}</p>}
        <Link href={href} className="breaking-news-toast-cta">
          Read more
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </div>
  );
}

export function BreakingNewsDock({ articles }: BreakingNewsDockProps) {
  const [mounted, setMounted] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const isMobileDock = useMobileDock();

  const count = articles.length;
  const hasMultiple = count > 1;
  const safeIndex = Math.min(activeIndex, Math.max(0, count - 1));
  const active = articles[safeIndex];

  useEffect(() => {
    setMounted(true);
    setCollapsed(readDockCollapsed());
  }, []);

  useEffect(() => {
    setActiveIndex((index) => Math.min(index, Math.max(0, count - 1)));
  }, [count]);

  const expand = useCallback(() => {
    setCollapsed(false);
    writeDockCollapsed(false);
  }, []);

  const collapse = useCallback(() => {
    setCollapsed(true);
    writeDockCollapsed(true);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((index) => (index <= 0 ? count - 1 : index - 1));
  }, [count]);

  const goNext = useCallback(() => {
    setActiveIndex((index) => (index >= count - 1 ? 0 : index + 1));
  }, [count]);

  if (!mounted || count === 0 || !active) return null;

  const tabLabel = active.toastTag?.trim() || "Breaking News";
  const displayLabel = shortenToastTag(tabLabel);

  return createPortal(
    <div className={`breaking-news-dock${collapsed ? " breaking-news-dock--collapsed" : ""}`}>
      {collapsed ? (
        <button
          type="button"
          className="breaking-news-tab"
          onClick={expand}
          aria-expanded="false"
          aria-controls="breaking-news-panel"
          aria-label={
            hasMultiple
              ? `${tabLabel}, ${count} stories`
              : `${tabLabel}: ${active.title}`
          }
        >
          <span className="breaking-news-tab-pulse" aria-hidden="true" />
          <span className="breaking-news-tab-label">{displayLabel}</span>
          {hasMultiple ? (
            <span className="breaking-news-tab-count">{count} stories</span>
          ) : isMobileDock ? (
            <span className="breaking-news-tab-count">{active.title}</span>
          ) : (
            <span className="breaking-news-tab-title">{active.title}</span>
          )}
          <span className="breaking-news-tab-chevron">
            <ChevronIcon direction="up" />
          </span>
        </button>
      ) : (
        <aside
          id="breaking-news-panel"
          className="breaking-news-toast"
          role="region"
          aria-label={
            hasMultiple
              ? `Breaking news, story ${safeIndex + 1} of ${count}`
              : `${tabLabel}: ${active.title}`
          }
        >
          <button
            type="button"
            className="breaking-news-toast-collapse"
            onClick={collapse}
            aria-expanded="true"
            aria-controls="breaking-news-panel"
            aria-label="Minimize breaking news"
          >
            <ChevronIcon direction="down" />
          </button>

          <BreakingNewsCard article={active} key={active.slug} />

          {hasMultiple && (
            <div className="breaking-news-toast-nav">
              <button
                type="button"
                className="breaking-news-toast-nav-btn"
                onClick={goPrev}
                aria-label="Previous story"
              >
                <ChevronIcon direction="left" />
              </button>

              <div className="breaking-news-toast-dots" role="tablist" aria-label="Breaking news stories">
                {articles.map((article, index) => (
                  <button
                    key={article.slug}
                    type="button"
                    role="tab"
                    className={`breaking-news-toast-dot${index === safeIndex ? " breaking-news-toast-dot--active" : ""}`}
                    aria-selected={index === safeIndex}
                    aria-label={`Story ${index + 1}: ${article.title}`}
                    onClick={() => setActiveIndex(index)}
                  />
                ))}
              </div>

              <span className="breaking-news-toast-counter" aria-hidden="true">
                {safeIndex + 1}/{count}
              </span>

              <button
                type="button"
                className="breaking-news-toast-nav-btn"
                onClick={goNext}
                aria-label="Next story"
              >
                <ChevronIcon direction="right" />
              </button>
            </div>
          )}
        </aside>
      )}
    </div>,
    document.body,
  );
}

/** @deprecated Use BreakingNewsDock */
export const BreakingNewsToast = BreakingNewsDock;

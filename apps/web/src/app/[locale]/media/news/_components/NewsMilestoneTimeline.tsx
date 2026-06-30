"use client";

import { Link } from "@/i18n/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { formatNewsDate, getMilestoneArticles } from "@/lib/content/media/news";

export function NewsMilestoneTimeline() {
  const milestones = getMilestoneArticles();
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const { scrollLeft, scrollWidth, clientWidth } = track;
    setCanScrollPrev(scrollLeft > 4);
    setCanScrollNext(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scroll = useCallback((direction: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction === "next" ? 320 : -320, behavior: "smooth" });
  }, []);

  if (milestones.length === 0) return null;

  return (
    <section className="bg-white py-16 md:py-24" aria-labelledby="news-milestones-title">
      <div className="container-content">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-12">
          <div className="about-section-title">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-text-muted">
              Power &amp; water
            </p>
            <h2
              id="news-milestones-title"
              className="font-display text-[clamp(1.5rem,3vw,2rem)] font-extrabold uppercase tracking-tight text-bg-dark"
            >
              Project Milestones
            </h2>
            <span className="about-title-bar" aria-hidden="true" />
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scroll("prev")}
              disabled={!canScrollPrev}
              aria-label="Previous milestones"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-bg-dark/15 bg-white text-bg-dark transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scroll("next")}
              disabled={!canScrollNext}
              aria-label="Next milestones"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-bg-dark/15 bg-white text-bg-dark transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="news-milestone-track scrollbar-hidden"
          role="list"
          onScroll={updateScrollState}
        >
          <div className="news-milestone-axis" aria-hidden="true" />
          {milestones.map((item, index) => {
            const year = item.publishedAt.slice(0, 4);
            const href = `/media/news/${item.slug}`;
            return (
              <article key={item.slug} role="listitem" className="news-milestone-node">
                <span className="news-milestone-year">{year}</span>
                <span className="news-milestone-dot" aria-hidden="true">
                  {index + 1}
                </span>
                <div className="news-milestone-card">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-accent">
                    {item.category}
                  </p>
                  <h3 className="mt-2 line-clamp-3 text-sm font-semibold leading-snug text-bg-dark">
                    <Link href={href} className="transition-colors hover:text-accent">
                      {item.title}
                    </Link>
                  </h3>
                  {item.impactMetric && (
                    <p className="mt-2 text-[11px] font-medium text-text-muted">{item.impactMetric}</p>
                  )}
                  <time className="mt-3 block text-[11px] text-text-muted" dateTime={item.publishedAt}>
                    {formatNewsDate(item.publishedAt)}
                  </time>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

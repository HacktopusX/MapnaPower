"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useMemo, useState } from "react";

import { ArrowLink, ScrollReveal } from "@mapna/ui";

import { NewsIrSidebar } from "./NewsIrSidebar";
import {
  NEWS_ARTICLES,
  SECTOR_FILTERS,
  formatNewsDate,
  getArticlesBySector,
  getSectorCounts,
  newsImageUrl,
  type NewsSector,
} from "@/lib/content/media/news";

type FilterId = "all" | NewsSector;

type NewsFeedSectionProps = {
  imageBySlug: Record<string, string>;
};

function EvidenceCard({
  article,
  index,
  imageBySlug,
}: {
  article: (typeof NEWS_ARTICLES)[number];
  index: number;
  imageBySlug: Record<string, string>;
}) {
  const href = `/media/news/${article.slug}`;
  const imageUrl =
    imageBySlug[article.slug] ?? newsImageUrl(article.imageSeed, 640, 360);

  return (
    <ScrollReveal delay={index * 60}>
      <article className="news-evidence-card group overflow-hidden rounded-card bg-white shadow-sm transition-shadow duration-200 hover:shadow-lg">
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={imageUrl}
            alt=""
            fill
            className="object-cover transition-transform duration-400 group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <span className="news-evidence-tag">{article.category}</span>
        </div>
        <div className="p-5">
          {article.impactMetric && (
            <p className="news-impact-strip">{article.impactMetric}</p>
          )}
          <time className="text-[13px] text-text-muted" dateTime={article.publishedAt}>
            {formatNewsDate(article.publishedAt)}
          </time>
          <h3 className="mt-2 line-clamp-2 text-[17px] font-semibold text-text-on-light">
            <Link href={href} className="transition-colors hover:text-accent">
              {article.title}
            </Link>
          </h3>
          {article.location && (
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-text-muted">
              {article.location}
            </p>
          )}
          <div className="mt-3">
            <ArrowLink href={href}>Read More</ArrowLink>
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}

export function NewsFeedSection({ imageBySlug }: NewsFeedSectionProps) {
  const [activeSector, setActiveSector] = useState<FilterId>("all");
  const counts = useMemo(() => getSectorCounts(), []);
  const articles = useMemo(() => getArticlesBySector(activeSector), [activeSector]);

  return (
    <section className="bg-bg-light py-16 md:py-24" aria-labelledby="news-feed-title">
      <div className="container-content">
        <div className="about-section-title mb-8">
          <h2
            id="news-feed-title"
            className="font-display text-[clamp(1.5rem,3vw,2rem)] font-extrabold uppercase tracking-tight text-bg-dark"
          >
            Evidence & Updates
          </h2>
          <span className="about-title-bar" aria-hidden="true" />
        </div>

        <div
          className="news-sector-rail mb-10 flex flex-wrap gap-2 md:mb-12"
          role="tablist"
          aria-label="Filter news by sector"
        >
          {SECTOR_FILTERS.map((filter) => {
            const isActive = activeSector === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveSector(filter.id)}
                className={`news-sector-pill ${isActive ? "is-active" : ""}`}
              >
                {filter.label}
                <span className="news-sector-count">{counts[filter.id]}</span>
              </button>
            );
          })}
        </div>

        <div className="news-feed-layout">
          <div>
            <div
              key={activeSector}
              className="news-feed-grid grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-2"
            >
              {articles.map((article, index) => (
                <EvidenceCard
                  key={article.slug}
                  article={article}
                  index={index}
                  imageBySlug={imageBySlug}
                />
              ))}
            </div>

            {articles.length === 0 && (
              <p className="py-12 text-center text-text-muted">No articles in this sector yet.</p>
            )}
          </div>

          <NewsIrSidebar />
        </div>
      </div>
    </section>
  );
}

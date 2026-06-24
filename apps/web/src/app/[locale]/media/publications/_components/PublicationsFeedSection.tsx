"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useMemo, useState } from "react";

import { ScrollReveal } from "@mapna/ui";

import { PublicationsSidebar } from "./PublicationsSidebar";
import {
  CATEGORY_FILTERS,
  CATEGORY_LABELS,
  formatPublicationDate,
  getCategoryCounts,
  getPublicationsByCategory,
  publicationImageUrl,
  type Publication,
  type PublicationCategory,
} from "@/lib/content/media/publications";

type FilterId = "all" | PublicationCategory;

type PublicationsFeedSectionProps = {
  imageBySlug: Record<string, string>;
  publications?: Publication[];
};

function PublicationCard({
  publication,
  index,
  imageBySlug,
}: {
  publication: Publication;
  index: number;
  imageBySlug: Record<string, string>;
}) {
  const href = `/media/publications/${publication.slug}`;
  const imageUrl =
    imageBySlug[publication.slug] ??
    publicationImageUrl(publication.imageSeed, 640, 400);

  return (
    <ScrollReveal delay={index * 50}>
      <article className="pub-card group">
        <Link href={href} className="pub-card-media relative block aspect-[4/3] overflow-hidden rounded-card">
          <Image
            src={imageUrl}
            alt=""
            fill
            className="object-cover transition-transform duration-400 group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </Link>
        <div className="pub-card-body">
          <p className="pub-card-category">{publication.categoryLabel}</p>
          <h3 className="pub-card-title">
            <Link href={href} className="transition-colors hover:text-accent">
              {publication.title}
            </Link>
          </h3>
          <p className="pub-card-excerpt">{publication.excerpt}</p>
          <div className="pub-card-footer">
            <span className="pub-card-author">{publication.authorName}</span>
            <span className="pub-card-read">{publication.readMinutes} min read</span>
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.75" />
      <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function PublicationsFeedSection({
  imageBySlug,
  publications: publicationsProp,
}: PublicationsFeedSectionProps) {
  const allPublications = publicationsProp ?? getPublicationsByCategory("all");
  const [activeCategory, setActiveCategory] = useState<FilterId>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const counts = useMemo(() => {
    if (!publicationsProp) return getCategoryCounts();
    const next = {
      all: publicationsProp.length,
      technology: 0,
      engineering: 0,
      sustainability: 0,
      research: 0,
      corporate: 0,
    } satisfies Record<FilterId, number>;
    for (const publication of publicationsProp) {
      next[publication.category] += 1;
    }
    return next;
  }, [publicationsProp]);

  const publications = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();

    let base =
      activeCategory === "all"
        ? allPublications
        : allPublications.filter((p) => p.category === activeCategory);

    if (trimmed) {
      base = base.filter(
        (p) =>
          p.title.toLowerCase().includes(trimmed) ||
          p.excerpt.toLowerCase().includes(trimmed) ||
          p.authorName.toLowerCase().includes(trimmed) ||
          p.categoryLabel.toLowerCase().includes(trimmed) ||
          p.tags.some((tag) => tag.toLowerCase().includes(trimmed)),
      );
    }

    return base;
  }, [activeCategory, allPublications, searchQuery]);

  return (
    <section className="pub-feed bg-white py-10 md:py-14" aria-labelledby="pub-feed-title">
      <div className="container-content">
        <h2 id="pub-feed-title" className="sr-only">
          Publication listings
        </h2>

        <div className="pub-toolbar">
          <div
            className="pub-category-rail"
            role="tablist"
            aria-label="Filter publications by category"
          >
            {CATEGORY_FILTERS.map((filter) => {
              const isActive = activeCategory === filter.id && !searchQuery.trim();
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(filter.id);
                    setSearchQuery("");
                  }}
                  className={`pub-category-tab ${isActive ? "is-active" : ""}`}
                >
                  {filter.label}
                  <span className="pub-category-count">{counts[filter.id]}</span>
                </button>
              );
            })}
          </div>

          <label className="pub-search">
            <span className="sr-only">Search publications</span>
            <SearchIcon />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search publications…"
              className="pub-search-input"
            />
          </label>
        </div>

        <div className="pub-feed-layout">
          <div>
            <div
              key={`${activeCategory}-${searchQuery}`}
              className="pub-feed-grid grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3"
            >
              {publications.map((publication, index) => (
                <PublicationCard
                  key={publication.slug}
                  publication={{
                    ...publication,
                    categoryLabel:
                      publication.categoryLabel ??
                      CATEGORY_LABELS[publication.category],
                  }}
                  index={index}
                  imageBySlug={imageBySlug}
                />
              ))}
            </div>

            {publications.length === 0 && (
              <p className="py-16 text-center text-text-muted">
                No publications match your search.
              </p>
            )}
          </div>

          <PublicationsSidebar imageBySlug={imageBySlug} publications={allPublications} />
        </div>
      </div>
    </section>
  );
}

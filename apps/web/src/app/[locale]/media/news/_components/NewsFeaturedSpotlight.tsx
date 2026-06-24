import Image from "next/image";
import { Link } from "@/i18n/navigation";

import { ArrowLink } from "@mapna/ui";

import { formatNewsDate, getFeaturedArticle } from "@/lib/content/media/news";

type NewsFeaturedSpotlightProps = {
  imageUrl: string;
};

export function NewsFeaturedSpotlight({ imageUrl }: NewsFeaturedSpotlightProps) {
  const article = getFeaturedArticle();
  const href = `/media/news/${article.slug}`;

  return (
    <section className="news-spotlight bg-white pb-16 pt-20 md:pb-24 md:pt-28" aria-labelledby="news-spotlight-title">
      <div className="container-content">
        <div className="about-section-title mb-10 md:mb-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-text-muted">
            Milestone spotlight
          </p>
          <h2
            id="news-spotlight-title"
            className="font-display text-[clamp(1.5rem,3vw,2rem)] font-extrabold uppercase tracking-tight text-bg-dark"
          >
            Featured Story
          </h2>
          <span className="about-title-bar" aria-hidden="true" />
        </div>

        <div className="news-spotlight-grid overflow-hidden rounded-card border border-bg-dark/10 bg-white shadow-lg">
          <div className="news-spotlight-media relative min-h-[280px] md:min-h-[420px]">
            <Image
              src={imageUrl}
              alt=""
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
            <div className="news-spotlight-media-gradient" aria-hidden="true" />
            <span className="news-spotlight-category">{article.category}</span>
          </div>

          <div className="news-spotlight-body flex flex-col justify-center p-8 md:p-10 lg:p-12">
            {article.impactMetric && (
              <p className="news-impact-metric mb-4">{article.impactMetric}</p>
            )}
            <time className="text-[13px] text-text-muted" dateTime={article.publishedAt}>
              {formatNewsDate(article.publishedAt)}
            </time>
            <h3 className="mt-3 font-display text-[clamp(1.25rem,2.5vw,1.75rem)] font-bold leading-snug text-bg-dark">
              <Link href={href} className="transition-colors hover:text-accent">
                {article.title}
              </Link>
            </h3>
            <p className="mt-4 text-[15px] leading-[1.75] text-text-muted">{article.excerpt}</p>
            {article.location && (
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-bg-dark/70">
                {article.location}
              </p>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <ArrowLink href={href}>Read full story</ArrowLink>
              <span className="text-[13px] text-text-muted">{article.readMinutes} min read</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

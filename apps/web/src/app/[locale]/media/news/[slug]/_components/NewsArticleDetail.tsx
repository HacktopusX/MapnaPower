import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";

import { ArrowLink } from "@mapna/ui";

import { NewsArticleAnalytics } from "@/components/NewsArticleAnalytics";
import {
  formatNewsDate,
  getArticleBySlug,
  getRelatedArticles,
  newsImageUrl,
} from "@/lib/content/media/news";
import { NEWS_AUTHOR } from "@/lib/seo/metadata";

type NewsArticleDetailProps = {
  slug: string;
  heroImageUrl?: string;
};

export function NewsArticleDetail({ slug, heroImageUrl }: NewsArticleDetailProps) {
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = getRelatedArticles(article);
  const headerImageUrl = heroImageUrl ?? newsImageUrl(article.imageSeed, 1920, 720);

  return (
    <>
      <NewsArticleAnalytics slug={article.slug} category={article.category} />
      <article className="news-article">
        <header className="news-article-hero hero-scroll-section">
          <div className="hero-cover-media" aria-hidden="true">
            <div className="hero-cover-image-frame">
              <Image
                src={headerImageUrl}
                alt={article.title}
                fill
                priority
                className="object-cover"
                sizes="100vw"
              />
            </div>
            <div className="news-article-hero-overlay" />
          </div>
          <div className="container-content news-article-hero-copy">
            <span className="news-article-category">{article.category}</span>
            <time className="mt-4 block text-sm text-white/80" dateTime={article.publishedAt}>
              {formatNewsDate(article.publishedAt)} · {article.readMinutes} min read
            </time>
            <p className="mt-2 text-xs font-medium text-white/70">By {NEWS_AUTHOR}</p>
            <h1 className="news-article-title font-display font-extrabold uppercase text-white">
              {article.title}
            </h1>
            {article.location && (
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-white/75">
                {article.location}
              </p>
            )}
          </div>
        </header>

        <div className="news-article-body-wrap bg-white py-12 md:py-16">
          <div className="container-content">
            <div className="news-article-layout">
              <div className="news-article-main">
                <p className="news-article-lead">{article.excerpt}</p>

                {article.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)} className="news-article-paragraph">
                    {paragraph}
                  </p>
                ))}

                <div className="mt-10 border-t border-bg-dark/10 pt-8">
                  <Link href="/media/news" className="btn-outline">
                    Back to news
                    <span className="arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
              </div>

              {article.keyFacts && article.keyFacts.length > 0 && (
                <aside className="news-key-facts" aria-label="Key facts">
                  <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-accent">
                    Key facts
                  </h2>
                  <dl className="mt-4 space-y-4">
                    {article.keyFacts.map((fact) => (
                      <div key={fact.label}>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-text-muted">
                          {fact.label}
                        </dt>
                        <dd className="mt-1 text-[15px] font-semibold text-bg-dark">{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="news-ir-cta mt-8 rounded-card border border-bg-dark/10 bg-bg-light p-5">
                    <p className="text-sm font-semibold text-bg-dark">Investor relations</p>
                    <p className="mt-2 text-[13px] leading-relaxed text-text-muted">
                      Questions about this announcement or MAPNA&apos;s financial performance?
                    </p>
                    <Link href="/shareholders/contact" className="mt-4 inline-block text-sm font-semibold text-accent hover:underline">
                      Contact IR team →
                    </Link>
                  </div>
                </aside>
              )}
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-bg-light py-16 md:py-20" aria-labelledby="related-news-title">
          <div className="container-content">
            <h2
              id="related-news-title"
              className="mb-8 font-display text-xl font-extrabold uppercase tracking-tight text-bg-dark"
            >
              Related milestones
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <article
                  key={item.slug}
                  className="overflow-hidden rounded-card border border-bg-dark/10 bg-white shadow-sm"
                >
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={newsImageUrl(item.imageSeed, 480, 300)}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <time className="text-[12px] text-text-muted" dateTime={item.publishedAt}>
                      {formatNewsDate(item.publishedAt)}
                    </time>
                    <h3 className="mt-2 line-clamp-2 text-[15px] font-semibold text-text-on-light">
                      {item.title}
                    </h3>
                    <div className="mt-3">
                      <ArrowLink href={`/media/news/${item.slug}`}>Read More</ArrowLink>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

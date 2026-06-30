import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";

import { ArrowLink } from "@mapna/ui";

import {
  formatPublicationDate,
  getPublicationBySlug,
  getRelatedPublications,
  publicationImageUrl,
} from "@/lib/content/media/publications";

type PublicationDetailProps = {
  slug: string;
  heroImageUrl?: string;
};

export function PublicationDetail({ slug, heroImageUrl }: PublicationDetailProps) {
  const publication = getPublicationBySlug(slug);
  if (!publication) notFound();

  const related = getRelatedPublications(publication);
  const headerImageUrl = heroImageUrl ?? publicationImageUrl(publication.imageSeed, 1400, 560);

  return (
    <article className="pub-article">
      <header className="pub-article-hero relative">
        <Image
          src={headerImageUrl}
          alt={publication.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="pub-article-hero-overlay" />
        <div className="container-content pub-article-hero-copy">
          <span className="pub-article-category">{publication.categoryLabel}</span>
          <time className="pub-article-date" dateTime={publication.publishedAt}>
            {formatPublicationDate(publication.publishedAt)} · {publication.readMinutes} min read
          </time>
          <p className="pub-article-author">By {publication.authorName}</p>
          <h1 className="pub-article-title font-display font-extrabold text-white">
            {publication.title}
          </h1>
          {publication.tags.length > 0 && (
            <ul className="pub-article-tags" aria-label="Tags">
              {publication.tags.map((tag) => (
                <li key={tag}>
                  <span className="pub-article-tag">{tag}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </header>

      <div className="pub-article-body-wrap bg-white py-12 md:py-16">
        <div className="container-content">
          <div className="pub-article-layout">
            <div className="pub-article-main">
              <p className="pub-article-lead">{publication.excerpt}</p>

              {publication.body.map((paragraph) => (
                <p key={paragraph.slice(0, 48)} className="pub-article-paragraph">
                  {paragraph}
                </p>
              ))}

              <div className="mt-10 border-t border-bg-dark/10 pt-8">
                <Link href="/media/publications" className="btn-outline">
                  Back to publications
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </div>
            </div>

            {related.length > 0 && (
              <aside className="pub-article-aside" aria-label="Related publications">
                <h2 className="pub-article-aside-title">Related</h2>
                <ul className="space-y-5">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/media/publications/${item.slug}`}
                        className="block text-[15px] font-semibold text-bg-dark transition-colors hover:text-accent"
                      >
                        {item.title}
                      </Link>
                      <time className="mt-1 block text-[12px] text-text-muted" dateTime={item.publishedAt}>
                        {formatPublicationDate(item.publishedAt)}
                      </time>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="bg-bg-light py-14 md:py-20" aria-labelledby="pub-related-grid-title">
          <div className="container-content">
            <h2
              id="pub-related-grid-title"
              className="mb-8 font-display text-xl font-extrabold uppercase tracking-tight text-bg-dark"
            >
              More in {publication.categoryLabel}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <article
                  key={item.slug}
                  className="overflow-hidden rounded-card border border-bg-dark/10 bg-white p-6 shadow-sm"
                >
                  <p className="text-xs font-bold uppercase tracking-wide text-accent">
                    {item.categoryLabel}
                  </p>
                  <h3 className="mt-2 text-[17px] font-semibold leading-snug text-bg-dark">
                    <Link href={`/media/publications/${item.slug}`} className="hover:text-accent">
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-text-muted">{item.excerpt}</p>
                  <div className="mt-4">
                    <ArrowLink href={`/media/publications/${item.slug}`}>Read</ArrowLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}

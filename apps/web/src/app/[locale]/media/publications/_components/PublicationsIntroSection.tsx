import Image from "next/image";
import { Link } from "@/i18n/navigation";

import {
  formatPublicationDate,
  getFeaturedPublication,
  PUBLICATIONS_HERO,
  type Publication,
} from "@/lib/content/media/publications";

type PublicationsIntroSectionProps = {
  imageUrl: string;
  publication?: Publication;
};

function AuthorAvatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <span className="pub-featured-avatar" aria-hidden="true">
      {initials}
    </span>
  );
}

export function PublicationsIntroSection({
  imageUrl,
  publication,
}: PublicationsIntroSectionProps) {
  const featured = publication ?? getFeaturedPublication();
  const href = `/media/publications/${featured.slug}`;

  return (
    <section className="pub-intro bg-white" aria-labelledby="pub-hero-title">
      <div className="container-content pub-intro-inner">
        <div className="pub-intro-copy">
          <span className="pub-hero-badge">{PUBLICATIONS_HERO.badge}</span>
          <h1
            id="pub-hero-title"
            className="pub-hero-title font-display font-extrabold tracking-tight text-bg-dark"
          >
            {PUBLICATIONS_HERO.title}
          </h1>
          <p className="pub-hero-subtitle">{PUBLICATIONS_HERO.subtitle}</p>
        </div>

        <Link href={href} className="pub-featured-card group block">
          <div className="pub-featured-media">
            <Image
              src={imageUrl}
              alt=""
              fill
              priority
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              sizes="(max-width: 1280px) 100vw, 1200px"
            />

            <div className="pub-featured-scrim" aria-hidden="true" />

            <div className="pub-featured-glass">
              <div className="pub-featured-glass-plate">
                <div className="pub-featured-glass-inner">
                  <div className="pub-featured-copy">
                    <h2 className="pub-featured-title">{featured.title}</h2>
                    <p className="pub-featured-excerpt">{featured.excerpt}</p>

                    <div className="pub-featured-meta">
                      <AuthorAvatar name={featured.authorName} />
                      <span className="pub-featured-author">{featured.authorName}</span>
                      <time dateTime={featured.publishedAt} className="pub-featured-date">
                        <CalendarIcon />
                        {formatPublicationDate(featured.publishedAt)}
                      </time>
                    </div>
                  </div>

                  <div className="pub-featured-aside">
                    <ul className="pub-featured-tags" aria-label="Tags">
                      {featured.tags.slice(0, 3).map((tag) => (
                        <li key={tag}>
                          <span className="pub-featured-tag">{tag}</span>
                        </li>
                      ))}
                    </ul>
                    <span className="pub-featured-arrow" aria-hidden="true">
                      <ArrowUpRightIcon />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}

function CalendarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 3v4M16 3v4M3 10h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 17L17 7M17 7H9M17 7v8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

import Image from "next/image";

import { NewsPulseStats } from "./NewsPulseStats";
import { NEWS_HERO, PORTFOLIO_PULSE } from "@/lib/content/media/news";

type NewsHeroSectionProps = {
  heroImageUrl: string;
};

export function NewsHeroSection({ heroImageUrl }: NewsHeroSectionProps) {
  return (
    <section className="news-hero hero-scroll-section" aria-labelledby="news-hero-title">
      <div className="news-hero-media hero-cover-media" aria-hidden="true">
        <div className="hero-cover-image-frame">
          <Image
            src={heroImageUrl}
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
        <div className="news-hero-overlay" />
      </div>

      <div className="container-content news-hero-inner">
        <div className="news-hero-copy">
          <p className="news-hero-eyebrow">{NEWS_HERO.eyebrow}</p>
          <span className="news-hero-rule" aria-hidden="true" />
          <h1 id="news-hero-title" className="news-hero-title font-display font-extrabold uppercase">
            {NEWS_HERO.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="news-hero-subtitle">{NEWS_HERO.subtitle}</p>
        </div>

        <div className="news-hero-stats-wrap">
          <p className="news-hero-stats-label">Portfolio pulse</p>
          <NewsPulseStats stats={PORTFOLIO_PULSE} />
        </div>
      </div>
    </section>
  );
}

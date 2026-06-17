import Image from "next/image";

import { NewsPulseStats } from "@/components/news/NewsPulseStats";
import { NEWS_HERO, PORTFOLIO_PULSE, newsImageUrl } from "@/lib/newsContent";

export function NewsHeroSection() {
  return (
    <section className="news-hero" aria-labelledby="news-hero-title">
      <div className="news-hero-media" aria-hidden="true">
        <Image
          src={newsImageUrl(NEWS_HERO.backgroundSeed, 1920, 1080)}
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="news-hero-overlay" />
        <div className="news-hero-grid-lines" />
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

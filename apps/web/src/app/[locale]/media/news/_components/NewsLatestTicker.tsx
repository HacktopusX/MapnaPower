import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { connection } from "next/server";

import { ScrollReveal } from "@mapna/ui";

import {
  getLatestTickerItems,
  isRecentArticle,
  newsImageUrl,
  NEWS_ARTICLES,
} from "@/lib/content/media/news";

export async function NewsLatestTicker() {
  await connection();

  const backgroundUrl = newsImageUrl("powerplant", 1920, 900);
  const items = getLatestTickerItems();

  return (
    <section className="news-ticker relative w-full overflow-hidden py-16 md:py-24" aria-label="Latest news">
      <Image
        src={backgroundUrl}
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-bg-dark/50 backdrop-blur-md" aria-hidden="true" />

      <div className="container-content relative z-10">
        <ScrollReveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/70">Breaking &amp; latest</p>
              <h2 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight text-white">
                News Ticker
              </h2>
            </div>
            <Link href="/media/news" className="text-sm font-semibold text-white/90 underline-offset-4 hover:text-accent hover:underline">
              View all news
            </Link>
          </div>

          <div className="glass-panel mx-auto max-w-[1400px] p-6 md:p-10">
            <div className="news-track scrollbar-hidden flex gap-5 overflow-x-auto pb-2 md:gap-6" role="list">
              {items.map((item, index) => {
                const article = NEWS_ARTICLES.find((a) => item.href.endsWith(a.slug));
                const recent = article ? isRecentArticle(article.publishedAt) : false;

                return (
                  <article
                    key={item.href}
                    role="listitem"
                    className="news-card group shrink-0"
                    style={{ animationDelay: `${index * 80}ms` }}
                  >
                    <Link href={item.href} className="block focus-visible:outline-offset-4">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                        <Image
                          src={item.imageUrl}
                          alt=""
                          fill
                          className="object-cover transition-transform duration-400 group-hover:scale-[1.03]"
                          sizes="280px"
                        />
                        {recent && (
                          <span className="news-ticker-new" aria-label="Published recently">
                            New
                          </span>
                        )}
                      </div>
                      <p className="news-card-title mt-3 line-clamp-4 text-[11px] font-semibold uppercase leading-snug tracking-wide transition-colors md:text-xs">
                        {item.title}
                      </p>
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

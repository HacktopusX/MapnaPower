import { Link } from "@/i18n/navigation";

import { IranMap } from "@/components/maps/IranMap";
import {
  IR_SIDEBAR,
  NEWS_LOCATIONS,
  formatNewsDate,
  getTopQuarterStories,
} from "@/lib/content/media/news";

function NewsMap() {
  return (
    <div className="news-map" aria-hidden="true">
      <IranMap points={[...NEWS_LOCATIONS]} variant="light" />
      <ul className="news-map-legend">
        {NEWS_LOCATIONS.map((loc) => (
          <li key={loc.id}>
            <Link href={`/media/news/${loc.slug}`} className="news-map-link">
              {loc.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function NewsIrSidebar() {
  const topStories = getTopQuarterStories();

  return (
    <aside className="news-ir-sidebar" aria-label="Investor relations and top stories">
      <div className="news-ir-block rounded-card border border-bg-dark/10 bg-white p-6 shadow-lg">
        <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-accent">
          {IR_SIDEBAR.title}
        </h3>
        <ul className="mt-4 space-y-3">
          {IR_SIDEBAR.links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="news-ir-link">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="news-ir-block rounded-card border border-bg-dark/10 bg-white p-6 shadow-lg">
        <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-bg-dark">
          {IR_SIDEBAR.topStoriesLabel}
        </h3>
        <ol className="mt-4 space-y-4">
          {topStories.map((story, index) => (
            <li key={story.slug} className="flex gap-3">
              <span className="news-ir-rank font-display">{index + 1}</span>
              <div>
                <Link href={`/media/news/${story.slug}`} className="news-ir-story-link">
                  {story.title}
                </Link>
                <time className="mt-1 block text-[11px] text-text-muted" dateTime={story.publishedAt}>
                  {formatNewsDate(story.publishedAt)}
                </time>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="news-ir-block rounded-card border border-bg-dark/10 bg-white p-6 shadow-lg">
        <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-bg-dark">
          Recent coverage map
        </h3>
        <div className="mt-4">
          <NewsMap />
        </div>
      </div>
    </aside>
  );
}

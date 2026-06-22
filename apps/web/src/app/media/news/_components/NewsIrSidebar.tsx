import Link from "next/link";

import {
  IR_SIDEBAR,
  NEWS_LOCATIONS,
  formatNewsDate,
  getTopQuarterStories,
} from "@/lib/newsContent";
import { IRAN_MAP_PATH, IRAN_MAP_VIEWBOX } from "@/lib/iranMap";

function NewsMap() {
  return (
    <div className="news-map" aria-hidden="true">
      <svg viewBox={IRAN_MAP_VIEWBOX} className="h-full w-full" preserveAspectRatio="xMidYMid meet">
        <path
          d={IRAN_MAP_PATH}
          fill="rgba(10,22,40,0.06)"
          stroke="rgba(10,22,40,0.15)"
          strokeWidth="0.5"
        />
        {NEWS_LOCATIONS.map((loc) => (
          <g key={loc.id}>
            <circle cx={loc.x} cy={loc.y} r="2.2" fill="var(--color-accent)" />
            <circle cx={loc.x} cy={loc.y} r="4" fill="none" stroke="var(--color-accent)" strokeOpacity="0.35" strokeWidth="0.5" />
          </g>
        ))}
      </svg>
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
      <div className="news-ir-block rounded-card border border-bg-dark/10 bg-white p-6 shadow-card">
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

      <div className="news-ir-block rounded-card border border-bg-dark/10 bg-white p-6 shadow-card">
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

      <div className="news-ir-block rounded-card border border-bg-dark/10 bg-white p-6 shadow-card">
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

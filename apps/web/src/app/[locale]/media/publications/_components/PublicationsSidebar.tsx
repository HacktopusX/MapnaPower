import Image from "next/image";
import { Link } from "@/i18n/navigation";

import {
  formatPublicationDate,
  getTrendingPublications,
  type Publication,
} from "@/lib/content/media/publications";

type PublicationsSidebarProps = {
  imageBySlug: Record<string, string>;
  publications?: Publication[];
};

export function PublicationsSidebar({ imageBySlug, publications }: PublicationsSidebarProps) {
  const trending = publications ?? getTrendingPublications(5);

  return (
    <aside className="pub-sidebar" aria-label="Trending publications">
      <div className="pub-sidebar-card">
        <h3 className="pub-sidebar-title">Trending</h3>
        <ol className="pub-sidebar-list">
          {trending.map((publication) => {
            const href = `/media/publications/${publication.slug}`;
            const imageUrl = imageBySlug[publication.slug];

            return (
              <li key={publication.slug} className="pub-sidebar-item">
                <Link href={href} className="pub-sidebar-link group">
                  <div className="pub-sidebar-thumb relative overflow-hidden rounded-ui">
                    {imageUrl ? (
                      <Image
                        src={imageUrl}
                        alt=""
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        sizes="72px"
                      />
                    ) : (
                      <span className="pub-sidebar-thumb-fallback" aria-hidden="true" />
                    )}
                  </div>
                  <div className="pub-sidebar-copy">
                    <p className="pub-sidebar-item-title">{publication.title}</p>
                    <p className="pub-sidebar-item-author">{publication.authorName}</p>
                    <time
                      className="pub-sidebar-item-date"
                      dateTime={publication.publishedAt}
                    >
                      {formatPublicationDate(publication.publishedAt)}
                    </time>
                    <span className="pub-sidebar-read">Read →</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </aside>
  );
}

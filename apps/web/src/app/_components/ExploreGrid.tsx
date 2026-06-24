import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ScrollReveal } from "@mapna/ui";

const DEFAULT_TILES = [
  {
    title: "Products",
    subtitle: "MAPNA's key products",
    href: "#products",
    imageUrl: "https://picsum.photos/seed/turbine/800/600",
  },
  {
    title: "Projects",
    subtitle: "MAPNA's Achievements in Major Projects",
    href: "#projects",
    imageUrl: "https://picsum.photos/seed/powerplant/800/600",
    badge: "UPDATED",
  },
  {
    title: "Careers",
    subtitle:
      "Join the industry pioneers and contribute to the development of innovative projects.",
    href: "#careers",
    imageUrl: "https://picsum.photos/seed/engineering/800/600",
  },
  {
    title: "Companies",
    subtitle: "Subsidiaries and Affiliates of MAPNA Group",
    href: "#subsidiaries",
    imageUrl: "https://picsum.photos/seed/infrastructure/800/600",
  },
];

export type ExploreGridProps = {
  tiles?: {
    title: string;
    subtitle: string;
    href: string;
    imageUrl: string;
    badge?: string;
  }[];
};

export function ExploreGrid({ tiles = DEFAULT_TILES }: ExploreGridProps = {}) {
  return (
    <section
      id="explore"
      className="explore-section relative section-padding overflow-hidden bg-bg-dark"
    >
      <div className="explore-bg-pattern pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-content relative z-10">
        <ScrollReveal>
          <div className="explore-grid mx-auto max-w-content overflow-hidden rounded-2xl border border-white/20">
            <div className="grid grid-cols-1 md:grid-cols-2">
              {tiles.map((tile, index) => (
                <Link
                  key={tile.title}
                  href={tile.href}
                  className="explore-tile group relative min-h-[240px] md:min-h-[280px]"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  {/* TODO: replace with real asset */}
                  <Image
                    src={tile.imageUrl}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-bg-dark/90 via-bg-dark/50 to-bg-dark/30"
                    aria-hidden="true"
                  />
                  {tile.badge && (
                    <span className="explore-badge absolute end-0 top-0" aria-hidden="true">
                      {tile.badge}
                    </span>
                  )}
                  <div className="relative z-10 flex h-full min-h-[240px] flex-col justify-end p-8 md:min-h-[280px]">
                    <h3 className="font-display text-2xl font-extrabold text-white md:text-3xl">
                      {tile.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80">
                      {tile.subtitle}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

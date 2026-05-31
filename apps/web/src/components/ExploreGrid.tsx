import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@mapna/ui";

const TILES = [
  {
    title: "Products",
    subtitle: "MAPNA's key products",
    href: "#products",
    seed: "turbine",
  },
  {
    title: "Projects",
    subtitle: "MAPNA's Achievements in Major Projects",
    href: "#projects",
    seed: "powerplant",
    badge: "UPDATED",
  },
  {
    title: "Careers",
    subtitle:
      "Join the industry pioneers and contribute to the development of innovative projects.",
    href: "#careers",
    seed: "engineering",
  },
  {
    title: "Companies",
    subtitle: "Subsidiaries and Affiliates of MAPNA Group",
    href: "#subsidiaries",
    seed: "infrastructure",
  },
];

export function ExploreGrid() {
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
              {TILES.map((tile, index) => (
                <Link
                  key={tile.title}
                  href={tile.href}
                  className="explore-tile group relative min-h-[240px] md:min-h-[280px]"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  {/* TODO: replace with real asset */}
                  <Image
                    src={`https://picsum.photos/seed/${tile.seed}/800/600`}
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

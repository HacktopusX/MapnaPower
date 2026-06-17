import Image from "next/image";

import { RD_INTRO, rdImageUrl } from "@/lib/rdContent";

export function RdIntroSection() {
  return (
    <section
      className="about-section bg-white pb-16 pt-24 md:pb-20 md:pt-32"
      aria-labelledby="rd-intro-title"
    >
      <div className="container-content">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-text-muted">
          {RD_INTRO.eyebrow}
        </p>

        <div className="grid gap-12 lg:grid-cols-[1fr_minmax(280px,420px)] lg:items-start lg:gap-16">
          <div>
            <div className="about-section-title mb-8">
              <h1
                id="rd-intro-title"
                className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold uppercase tracking-tight text-bg-dark"
              >
                {RD_INTRO.title}
              </h1>
              <span className="about-title-bar" aria-hidden="true" />
            </div>

            <p className="max-w-3xl text-[15px] leading-[1.85] text-text-muted">{RD_INTRO.intro}</p>
          </div>

          <figure className="rd-intro-figure overflow-hidden rounded-card border border-bg-dark/10 shadow-card">
            <div className="relative aspect-[4/3]">
              <Image
                src={rdImageUrl(RD_INTRO.heroImageSeed, 840, 630)}
                alt="MAPNA research and development facilities"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 420px"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-bg-dark/45 via-transparent to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute inset-x-0 bottom-0 px-5 pb-5">
                <span className="inline-block rounded bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                  Innovation &amp; localization
                </span>
              </figcaption>
            </div>
          </figure>
        </div>

        <div className="awards-academic-divider mt-12 md:mt-16" aria-hidden="true" />
      </div>
    </section>
  );
}

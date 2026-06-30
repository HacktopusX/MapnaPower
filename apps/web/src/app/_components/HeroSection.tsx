import Image from "next/image";
import { Eyebrow } from "@mapna/ui";

import { HeroMapPanel } from "./HeroMapPanel";
import { HERO_POWERPLANT_IMAGE } from "@/lib/assets/images";

const DEFAULTS = {
  eyebrow: "ENGINEERING PROGRESS",
  headline: "Empowering Tomorrow",
  body: "As an innovative and solution-oriented company, we are dedicated to enhancing the quality of life and fostering a better world through cutting-edge technologies and advanced engineering solutions.",
  ctaLabel: "Explore Our Work",
  ctaHref: "#fields",
  imageUrl: HERO_POWERPLANT_IMAGE,
};

export type HeroSectionProps = {
  eyebrow?: string;
  headline?: string;
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
  imageUrl?: string;
  imageAlt?: string;
  mapLabel?: string;
};

export function HeroSection({
  eyebrow = DEFAULTS.eyebrow,
  headline = DEFAULTS.headline,
  body = DEFAULTS.body,
  ctaLabel = DEFAULTS.ctaLabel,
  ctaHref = DEFAULTS.ctaHref,
  imageUrl = DEFAULTS.imageUrl,
  imageAlt = "Industrial power plant facility at dusk",
  mapLabel = "Power generation footprint",
}: HeroSectionProps = {}) {
  return (
    <section className="hero-section hero-scroll-section relative w-full">
      <div className="hero-cover-media" aria-hidden="true">
        <div className="hero-cover-image-frame">
          <Image
            src={imageUrl}
            alt={imageAlt}
            fill
            priority
            className="hero-cover-image object-cover"
            sizes="100vw"
          />
        </div>
        <div className="hero-overlay" aria-hidden="true" />
      </div>
      <div className="w-full h-full absolute bg-black/50 backdrop-blur-md"></div>
      <div className="hero-layout">
        <div className="hero-copy">
          <Eyebrow className="mb-4 tracking-[0.2em]">{eyebrow}</Eyebrow>
          <h1 className="font-display text-[clamp(48px,8vw,96px)] font-extrabold leading-[1.05] text-white">
            {headline}
          </h1>
          <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-white/75">{body}</p>
          <a href={ctaHref} className="btn-primary mt-8">
            {ctaLabel}
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </a>
        </div>

        <div className="hero-map-panel z-10">
          <HeroMapPanel autoCycle label={mapLabel} />
        </div>

        <div
          className="hero-scroll-cue absolute bottom-6 start-1/2 -translate-x-1/2 text-white/60"
          aria-hidden="true"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="animate-bounce-chevron"
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}

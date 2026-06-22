import Image from "next/image";
import { Eyebrow } from "@mapna/ui";

const DEFAULTS = {
  eyebrow: "ENGINEERING PROGRESS",
  headline: "Empowering Tomorrow",
  body: "As an innovative and solution-oriented company, we are dedicated to enhancing the quality of life and fostering a better world through cutting-edge technologies and advanced engineering solutions.",
  ctaLabel: "Explore Our Work",
  ctaHref: "#fields",
  imageUrl: "https://picsum.photos/seed/powerplant/1920/1080",
};

export type HeroSectionProps = {
  eyebrow?: string;
  headline?: string;
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
  imageUrl?: string;
};

export function HeroSection({
  eyebrow = DEFAULTS.eyebrow,
  headline = DEFAULTS.headline,
  body = DEFAULTS.body,
  ctaLabel = DEFAULTS.ctaLabel,
  ctaHref = DEFAULTS.ctaHref,
  imageUrl = DEFAULTS.imageUrl,
}: HeroSectionProps = {}) {
  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden">
      {/* TODO: replace with real asset */}
      <Image
        src={imageUrl}
        alt="Industrial power plant facility at dusk"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(10,22,40,0.85) 40%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="absolute bottom-0 start-0 max-w-xl p-10 md:p-20">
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

      <div
        className="absolute bottom-6 start-1/2 -translate-x-1/2 text-white/60"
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
    </section>
  );
}

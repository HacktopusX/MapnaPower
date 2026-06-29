import Image from "next/image";
import Link from "next/link";

import { SHAREHOLDERS_HERO } from "@/lib/content/shareholders";

export function ShareholdersHero() {
  return (
    <section className="sh-hero hero-scroll-section" aria-labelledby="sh-hero-title">
      <div className="sh-hero-media hero-cover-media" aria-hidden="true">
        <div className="hero-cover-image-frame">
          <Image
            src={SHAREHOLDERS_HERO.backgroundImage}
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
        <div className="sh-hero-overlay" />
      </div>

      <div className="sh-hero-stage">
        <div className="container-content sh-hero-copy">
          <p className="sh-hero-eyebrow">{SHAREHOLDERS_HERO.eyebrow}</p>
          <span className="sh-hero-rule" aria-hidden="true" />
          <h1
            id="sh-hero-title"
            className="sh-hero-title font-display font-extrabold uppercase text-white"
          >
            {SHAREHOLDERS_HERO.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
        </div>

        <div className="sh-hero-bar-anchor">
          <div className="container-content">
            <div className="sh-hero-bar surface-light-inset">
              <p className="sh-hero-bar-text">{SHAREHOLDERS_HERO.intro}</p>
              <Link href={SHAREHOLDERS_HERO.cta.href} className="sh-hero-cta">
                {SHAREHOLDERS_HERO.cta.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

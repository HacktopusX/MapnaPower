import Image from "next/image";

import { RD_HERO } from "@/lib/content/company/rd";

export function RdHero() {
  return (
    <section className="rd-hero hero-scroll-section" aria-labelledby="rd-hero-title">
      <div className="rd-hero-media hero-cover-media" aria-hidden="true">
        <div className="hero-cover-image-frame">
          <Image
            src={RD_HERO.backgroundImage}
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
        <div className="rd-hero-overlay" />
      </div>

      <div className="rd-hero-stage">
        <div className="container-content rd-hero-copy">
          <p className="rd-hero-eyebrow">{RD_HERO.eyebrow}</p>
          <span className="rd-hero-rule" aria-hidden="true" />
          <h1
            id="rd-hero-title"
            className="rd-hero-title font-display font-extrabold uppercase text-white"
          >
            {RD_HERO.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
        </div>

        <div className="rd-hero-bar-anchor">
          <div className="container-content">
            <div className="rd-hero-bar surface-light-inset">
              <p className="rd-hero-bar-text">{RD_HERO.intro}</p>
              <ul className="rd-hero-chips" aria-label="Technology focus areas">
                {RD_HERO.chips.map((chip) => (
                  <li key={chip} className="rd-hero-chip">
                    {chip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ABOUT_HERO } from "@/lib/content/company/about";

export function AboutHero() {
  return (
    <section className="about-hero hero-scroll-section" aria-labelledby="about-hero-title">
      <div className="about-hero-media hero-cover-media" aria-hidden="true">
        <div className="hero-cover-image-frame">
          <Image
            src={ABOUT_HERO.backgroundImage}
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
        <div className="about-hero-overlay" />
      </div>

      <div className="about-hero-stage">
        <div className="container-content about-hero-copy">
          <p className="about-hero-eyebrow">{ABOUT_HERO.eyebrow}</p>
          <span className="about-hero-rule" aria-hidden="true" />
          <h1
            id="about-hero-title"
            className="about-hero-title font-display font-extrabold uppercase text-white"
          >
            {ABOUT_HERO.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
        </div>

        <div className="about-hero-bar-anchor">
          <div className="container-content">
            <div className="about-hero-bar surface-light-inset">
              <div className="about-hero-bar-main">
                <p className="about-hero-bar-text">{ABOUT_HERO.intro}</p>
                <Link href={ABOUT_HERO.cta.href} className="about-hero-cta">
                  {ABOUT_HERO.cta.label}
                </Link>
              </div>
              <div className="about-hero-bar-image">
                <Image
                  src={ABOUT_HERO.barImage}
                  alt="Globe and commemorative award on a desk"
                  fill
                  className="object-cover"
                  sizes="220px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

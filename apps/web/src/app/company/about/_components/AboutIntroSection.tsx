import { ABOUT_INTRO } from "@/lib/aboutContent";

export function AboutIntroSection() {
  return (
    <section className="about-section about-section--after-hero bg-white pb-16 pt-0 md:pb-24">
      <div className="container-content">
        <div className="about-two-col about-two-col--intro gap-12 lg:gap-20">
          <div className="about-body-col">
            <p className="text-[15px] leading-[1.85] text-text-muted">{ABOUT_INTRO.body}</p>
          </div>
          <div className="about-headline-col">
            <h2 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold uppercase leading-[1.1] tracking-tight text-bg-dark">
              {ABOUT_INTRO.headline}
            </h2>
            <p className="mt-6 text-lg font-semibold uppercase tracking-wide text-bg-dark/90">
              {ABOUT_INTRO.subheadline}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

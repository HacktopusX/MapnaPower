import { ABOUT_HONORS } from "@/lib/aboutContent";
import { ContentBulletList } from "@/components/shared/ContentBulletList";

export function AboutHonorsSection() {
  return (
    <section className="about-honors bg-bg-light py-16 md:py-24">
      <div className="about-honors-watermark" aria-hidden="true" />
      <div className="container-content relative z-10">
        <div className="about-section-title mb-8">
          <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold uppercase tracking-tight text-accent">
            {ABOUT_HONORS.title}
          </h2>
          <span className="about-title-bar" aria-hidden="true" />
        </div>

        <p className="mb-12 max-w-4xl text-[15px] leading-[1.85] text-text-muted">
          {ABOUT_HONORS.intro}
        </p>

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <ContentBulletList items={ABOUT_HONORS.leftColumn} />
          <ContentBulletList items={ABOUT_HONORS.rightColumn} />
        </div>
      </div>
    </section>
  );
}

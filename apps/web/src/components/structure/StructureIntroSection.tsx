import { STRUCTURE_INTRO } from "@/lib/structureContent";
import { ContentBulletList } from "@/components/shared/ContentBulletList";

export function StructureIntroSection() {
  return (
    <section
      className="about-section bg-white pb-16 pt-24 md:pb-20 md:pt-32"
      aria-labelledby="structure-intro-title"
    >
      <div className="container-content">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-text-muted">
          {STRUCTURE_INTRO.eyebrow}
        </p>

        <div className="about-section-title mb-8">
          <h1
            id="structure-intro-title"
            className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold uppercase tracking-tight text-bg-dark"
          >
            {STRUCTURE_INTRO.title}
          </h1>
          <span className="about-title-bar" aria-hidden="true" />
        </div>

        <p className="mb-12 max-w-3xl text-[15px] leading-[1.85] text-text-muted">
          {STRUCTURE_INTRO.intro}
        </p>

        <div className="awards-academic-divider mb-12" aria-hidden="true" />

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="mb-6 text-sm font-bold uppercase tracking-[0.12em] text-accent">
              Corporate governance
            </h2>
            <ContentBulletList items={STRUCTURE_INTRO.leftColumn} />
          </div>
          <div>
            <h2 className="mb-6 text-sm font-bold uppercase tracking-[0.12em] text-accent">
              Business divisions
            </h2>
            <ContentBulletList items={STRUCTURE_INTRO.rightColumn} />
          </div>
        </div>
      </div>
    </section>
  );
}

import { ABOUT_PIONEER } from "@/lib/aboutContent";

function AboutSubsectionTitle({ title }: { title: string }) {
  return (
    <div className="about-subsection-heading">
      <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-accent">{title}</h3>
      <span className="about-subsection-hatch" aria-hidden="true" />
    </div>
  );
}

export function AboutPioneerSection() {
  const [topLeft, topRight, bottomLeft, bottomRight] = ABOUT_PIONEER.sections;

  return (
    <section className="about-pioneer bg-white py-16 md:py-24">
      <div className="about-pioneer-watermark" aria-hidden="true" />
      <div className="container-content relative z-10">
        <div className="about-section-title mb-14 md:mb-20">
          <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold uppercase tracking-tight text-accent">
            {ABOUT_PIONEER.title}
          </h2>
          <span className="about-title-bar" aria-hidden="true" />
        </div>

        <div className="grid gap-14 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-20">
          <article>
            <AboutSubsectionTitle title={topLeft.title} />
            <div className="mt-6 space-y-5">
              {topLeft.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="text-[15px] leading-[1.85] text-text-muted">
                  {p}
                </p>
              ))}
            </div>
          </article>

          <article>
            <AboutSubsectionTitle title={topRight.title} />
            <div className="mt-6 space-y-5">
              {topRight.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="text-[15px] leading-[1.85] text-text-muted">
                  {p}
                </p>
              ))}
            </div>
          </article>

          <article>
            <AboutSubsectionTitle title={bottomLeft.title} />
            <div className="mt-6 space-y-5">
              {bottomLeft.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="text-[15px] leading-[1.85] text-text-muted">
                  {p}
                </p>
              ))}
            </div>
          </article>

          <article>
            <AboutSubsectionTitle title={bottomRight.title} />
            <div className="mt-6 space-y-5">
              {bottomRight.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="text-[15px] leading-[1.85] text-text-muted">
                  {p}
                </p>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

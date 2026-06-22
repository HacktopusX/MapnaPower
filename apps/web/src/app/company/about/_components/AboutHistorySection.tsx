import { ABOUT_HISTORY } from "@/lib/aboutContent";

export function AboutHistorySection() {
  return (
    <section className="about-section bg-white pb-16 md:pb-24">
      <div className="container-content">
        <div className="about-two-col gap-12 lg:gap-20">
          <div className="about-headline-col">
            <h2 className="font-display text-[clamp(2rem,5vw,3.25rem)] font-extrabold uppercase tracking-tight text-bg-dark">
              {ABOUT_HISTORY.title}
            </h2>
            <p className="mt-4 text-lg font-semibold uppercase tracking-wide text-bg-dark/90">
              {ABOUT_HISTORY.subheadline}
            </p>
            <p className="mt-8 text-[15px] leading-[1.85] text-text-muted">
              {ABOUT_HISTORY.leftBody}
            </p>
          </div>
          <div className="about-body-col space-y-6">
            {ABOUT_HISTORY.rightParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="text-[15px] leading-[1.85] text-text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { SHAREHOLDERS_INTRO } from "@/lib/content/shareholders";

export function ShareholdersIntroSection() {
  return (
    <section
      className="sh-intro bg-white pb-16 pt-24 md:pb-20 md:pt-32"
      aria-labelledby="sh-intro-title"
    >
      <div className="container-content">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-text-muted">
          {SHAREHOLDERS_INTRO.eyebrow}
        </p>

        <div className="about-section-title mb-8">
          <h2
            id="sh-intro-title"
            className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold uppercase text-bg-dark"
          >
            {SHAREHOLDERS_INTRO.title}
          </h2>
          <span className="about-title-bar" aria-hidden="true" />
        </div>

        <p className="mb-12 max-w-3xl text-[15px] leading-[1.85] text-text-muted">
          {SHAREHOLDERS_INTRO.body}
        </p>

        <ul id="stock" className="sh-highlights-grid">
          {SHAREHOLDERS_INTRO.highlights.map((item) => (
            <li key={item.label} className="sh-highlight-card">
              <span className="sh-highlight-label">{item.label}</span>
              <span className="sh-highlight-value">{item.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

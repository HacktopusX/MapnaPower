import { MANAGEMENT_INTRO } from "@/lib/managementContent";

function ResponsibilitiesList({ items }: { items: readonly string[] }) {
  return (
    <ul className="about-honors-list space-y-4">
      {items.map((item) => (
        <li key={item.slice(0, 60)} className="text-[15px] leading-[1.75] text-text-muted">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ManagementBoardSection() {
  const { boardOfDirectors, downloadCv } = MANAGEMENT_INTRO;

  return (
    <section
      className="about-section bg-white pb-16 pt-24 md:pb-20 md:pt-32"
      aria-labelledby="management-intro-title"
    >
      <div className="container-content">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-text-muted">
          {MANAGEMENT_INTRO.eyebrow}
        </p>

        <div className="about-section-title mb-8">
          <h1
            id="management-intro-title"
            className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold uppercase tracking-tight text-bg-dark"
          >
            {MANAGEMENT_INTRO.title}
          </h1>
          <span className="about-title-bar" aria-hidden="true" />
        </div>

        <p className="mb-12 max-w-3xl text-[15px] leading-[1.85] text-text-muted">
          {MANAGEMENT_INTRO.intro}
        </p>

        <div className="awards-academic-divider mb-12" aria-hidden="true" />

        <div className="grid gap-12 lg:grid-cols-[1fr_minmax(280px,360px)] lg:gap-16">
          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.12em] text-accent">
              {boardOfDirectors.title}
            </h2>
            <p className="mb-8 max-w-2xl text-[15px] leading-[1.85] text-text-muted">
              {boardOfDirectors.description}
            </p>
            <ResponsibilitiesList items={boardOfDirectors.responsibilities} />
          </div>

          <aside className="lg:pt-2">
            <div className="management-cv-card rounded-card border border-bg-dark/10 bg-bg-light p-8 shadow-card">
              <div
                className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-accent/10 text-accent"
                aria-hidden="true"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  className="h-7 w-7"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 10v6m0 0l-3-3m3 3l3-3M7 7h10a2 2 0 012 2v10a2 2 0 01-2 2H7a2 2 0 01-2-2V9a2 2 0 012-2z"
                  />
                </svg>
              </div>
              <h3 className="mb-3 font-display text-lg font-extrabold uppercase tracking-tight text-bg-dark">
                {downloadCv.label}
              </h3>
              <p className="mb-8 text-[14px] leading-[1.75] text-text-muted">
                {downloadCv.description}
              </p>
              <a
                href={downloadCv.href}
                download={downloadCv.fileName}
                className="inline-flex w-full items-center justify-center gap-2 rounded-card bg-accent px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
                Download PDF
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

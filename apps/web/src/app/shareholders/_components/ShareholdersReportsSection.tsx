import type { ReportCategory } from "@/lib/content/shareholders";

import { DownloadReportCard } from "./DownloadReportCard";

type ShareholdersReportsSectionProps = {
  categories?: ReportCategory[];
};

export function ShareholdersReportsSection({
  categories = [],
}: ShareholdersReportsSectionProps) {
  return (
    <section
      id="reports"
      className="sh-reports surface-light py-section"
      aria-labelledby="sh-reports-title"
    >
      <div className="container-content">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-accent">
          Disclosures
        </p>
        <div className="about-section-title mb-6">
          <h2
            id="sh-reports-title"
            className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold uppercase text-bg-dark"
          >
            Reports &amp; downloads
          </h2>
          <span className="about-title-bar" aria-hidden="true" />
        </div>
        <p className="mb-16 max-w-2xl text-[15px] leading-[1.85] text-text-muted">
          All published materials are available for direct download. Interactive charts and
          data tables will be added in a future update.
        </p>

        <div className="sh-reports-stack">
          {categories.map((category) => (
            <section
              key={category.id}
              id={category.anchor}
              className="sh-report-category"
              aria-labelledby={`sh-cat-${category.id}`}
            >
              <header className="sh-report-category-head">
                <h3
                  id={`sh-cat-${category.id}`}
                  className="font-display text-xl font-extrabold uppercase text-bg-dark md:text-2xl"
                >
                  {category.title}
                </h3>
                <p className="sh-report-category-desc">{category.description}</p>
              </header>

              <ul className="sh-report-grid">
                {category.reports.map((report) => (
                  <li key={report.id}>
                    <DownloadReportCard report={report} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

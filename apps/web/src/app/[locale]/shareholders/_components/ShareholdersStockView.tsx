import Link from "next/link";

import { STOCK_PAGE } from "@/lib/content/shareholders";

import { ShareholdersSidebar } from "./ShareholdersSidebar";
import { ShareholdersSubpageHero } from "./ShareholdersSubpageHero";

export function ShareholdersStockView() {
  return (
    <>
      <ShareholdersSubpageHero title={STOCK_PAGE.title} description={STOCK_PAGE.description} />

      <section className="sh-sub-content surface-light py-section">
        <div className="container-content sh-sub-layout">
          <ShareholdersSidebar currentPath={STOCK_PAGE.path} />

          <div className="sh-sub-main">
            <p className="sh-sub-intro">{STOCK_PAGE.intro}</p>

            <ul className="sh-highlights-grid">
              {STOCK_PAGE.facts.map((fact) => (
                <li key={fact.label} className="sh-highlight-card">
                  <span className="sh-highlight-label">{fact.label}</span>
                  <span className="sh-highlight-value">{fact.value}</span>
                </li>
              ))}
            </ul>

            <p className="sh-sub-note">
              Interactive price charts and trading data will be added in a future release. Download
              financial disclosures from the reports sections below.
            </p>

            <div className="sh-sub-links">
              <Link href="/shareholders/reports" className="btn-outline">
                Financial reports
              </Link>
              <Link href="/shareholders/annual-reports" className="btn-outline">
                Annual reports
              </Link>
            </div>

            <p className="sh-sub-back">
              <Link href="/shareholders" className="text-accent hover:underline">
                ← Back to shareholders overview
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

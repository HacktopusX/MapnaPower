import Link from "next/link";

import type { ShareholderReport } from "@/lib/content/shareholders";

import { ShareholdersReportsGrid } from "./ShareholdersReportsGrid";
import { ShareholdersSidebar } from "./ShareholdersSidebar";
import { ShareholdersSubpageHero } from "./ShareholdersSubpageHero";

type ShareholdersCategoryViewProps = {
  path: string;
  title: string;
  description: string;
  intro?: string;
  reports: ShareholderReport[];
};

export function ShareholdersCategoryView({
  path,
  title,
  description,
  intro,
  reports,
}: ShareholdersCategoryViewProps) {
  return (
    <>
      <ShareholdersSubpageHero title={title} description={description} />

      <section className="sh-sub-content surface-light py-section">
        <div className="container-content sh-sub-layout">
          <ShareholdersSidebar currentPath={path} />

          <div className="sh-sub-main">
            {intro ? <p className="sh-sub-intro">{intro}</p> : null}

            <p className="sh-sub-note">
              All materials are available for direct download. Charts and data tables will be added
              in a future update.
            </p>

            <ShareholdersReportsGrid reports={reports} />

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

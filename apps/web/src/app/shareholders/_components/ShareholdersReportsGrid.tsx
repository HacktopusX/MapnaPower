import type { ShareholderReport } from "@/lib/content/shareholders";

import { DownloadReportCard } from "./DownloadReportCard";

type ShareholdersReportsGridProps = {
  reports: ShareholderReport[];
  emptyMessage?: string;
};

export function ShareholdersReportsGrid({
  reports,
  emptyMessage = "No reports are available in this section yet.",
}: ShareholdersReportsGridProps) {
  if (reports.length === 0) {
    return <p className="sh-empty-state">{emptyMessage}</p>;
  }

  return (
    <ul className="sh-report-grid">
      {reports.map((report) => (
        <li key={report.id}>
          <DownloadReportCard report={report} />
        </li>
      ))}
    </ul>
  );
}

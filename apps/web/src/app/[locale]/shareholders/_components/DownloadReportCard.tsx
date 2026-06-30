import {
  formatLabel,
  formatReportDate,
  type ShareholderReport,
} from "@/lib/content/shareholders";

type DownloadReportCardProps = {
  report: ShareholderReport;
};

function FormatIcon({ format }: { format: ShareholderReport["format"] }) {
  const label = formatLabel(format);

  return (
    <span className="sh-report-format" aria-hidden="true">
      {label}
    </span>
  );
}

function DownloadIcon() {
  return (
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
  );
}

export function DownloadReportCard({ report }: DownloadReportCardProps) {
  return (
    <article className="sh-report-card">
      <div className="sh-report-card-head">
        <FormatIcon format={report.format} />
        <time className="sh-report-date" dateTime={report.publishedAt}>
          {formatReportDate(report.publishedAt)}
        </time>
      </div>

      <h3 className="sh-report-title">{report.title}</h3>

      {report.description ? (
        <p className="sh-report-desc">{report.description}</p>
      ) : null}

      <div className="sh-report-meta">
        <span className="sh-report-size">{report.fileSize}</span>
      </div>

      <a
        href={report.href}
        download={report.fileName}
        className="sh-report-download"
      >
        <DownloadIcon />
        Download {formatLabel(report.format)}
      </a>
    </article>
  );
}

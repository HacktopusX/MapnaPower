import type {
  ReportCategory,
  ReportFormat,
  ShareholderReport,
} from "@/lib/content/shareholders";
import {
  CATEGORY_META,
  STATIC_REPORTS_BY_SLUG,
  type StaticShareholderReport,
} from "@/lib/content/shareholders/static";
import type { CmsShareholderReport } from "@/lib/cms/types";
import { resolveMediaUrl } from "@/lib/cms/media";
import { resolveCmsString } from "@/lib/cms/resolve-string";

function normalizeDate(value: string | null | undefined): string {
  if (!value) return "";
  return value.slice(0, 10);
}

function fileNameFromUrl(url: string): string {
  const segment = url.split("/").pop();
  return segment?.split("?")[0] ?? "download";
}

function staticToReport(report: StaticShareholderReport): ShareholderReport {
  return {
    id: report.slug,
    title: report.title,
    description: report.description,
    publishedAt: report.publishedAt,
    fileSize: report.fileSizeLabel,
    href: report.href,
    fileName: report.fileName,
    format: report.format,
    category: report.category,
  };
}

function cmsDocToReport(doc: CmsShareholderReport): ShareholderReport | null {
  const slug = resolveCmsString(doc.slug);
  if (!slug) return null;

  const staticFallback = STATIC_REPORTS_BY_SLUG.get(slug);
  const fileUrl = resolveMediaUrl(doc.file);
  const href = fileUrl ?? staticFallback?.href;
  const fileName =
    (fileUrl ? fileNameFromUrl(fileUrl) : undefined) ??
    staticFallback?.fileName ??
    `${slug}.${doc.format ?? "pdf"}`;

  if (!href) return null;

  const categoryRaw = resolveCmsString(doc.category) || staticFallback?.category;
  const category = categoryRaw as ShareholderReport["category"];
  if (!category) return null;

  const title = resolveCmsString(doc.title) || staticFallback?.title;
  if (!title) return null;

  const description =
    resolveCmsString(doc.description) || staticFallback?.description || undefined;

  return {
    id: slug,
    title,
    description,
    publishedAt: normalizeDate(doc.publishedAt) || staticFallback?.publishedAt || "",
    fileSize: resolveCmsString(doc.fileSizeLabel) || staticFallback?.fileSizeLabel || "—",
    href,
    fileName,
    format: (doc.format ?? staticFallback?.format ?? "pdf") as ReportFormat,
    category,
  };
}

export function mergeShareholderReports(
  cmsDocs: CmsShareholderReport[],
): ShareholderReport[] {
  const bySlug = new Map<string, ShareholderReport>();

  for (const staticReport of STATIC_REPORTS_BY_SLUG.values()) {
    bySlug.set(staticReport.slug, staticToReport(staticReport));
  }

  for (const doc of cmsDocs) {
    const merged = cmsDocToReport(doc);
    if (merged) {
      bySlug.set(merged.id, merged);
    }
  }

  return [...bySlug.values()].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function groupReportsByCategory(reports: ShareholderReport[]): ReportCategory[] {
  return CATEGORY_META.map((meta) => ({
    id: meta.id,
    title: meta.title,
    description: meta.description,
    anchor: meta.anchor,
    reports: reports
      .filter((report) => report.category === meta.id)
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
  })).filter((category) => category.reports.length > 0);
}

export function getReportsForCategory(
  reports: ShareholderReport[],
  categoryId: string,
): ShareholderReport[] {
  return reports
    .filter((report) => report.category === categoryId)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getCategoryMeta(categoryId: string) {
  return CATEGORY_META.find((meta) => meta.id === categoryId);
}

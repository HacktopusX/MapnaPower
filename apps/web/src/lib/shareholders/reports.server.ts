import { getPublishedShareholderReports } from "@/lib/cms/payload";
import {
  getReportsForCategory,
  groupReportsByCategory,
  mergeShareholderReports,
} from "@/lib/content/shareholders/merge";

export async function getMergedShareholderReports() {
  const cmsReports = await getPublishedShareholderReports();
  return mergeShareholderReports(cmsReports);
}

export async function getMergedReportCategories() {
  const reports = await getMergedShareholderReports();
  return groupReportsByCategory(reports);
}

export async function getMergedReportsForCategory(categoryId: string) {
  const reports = await getMergedShareholderReports();
  return getReportsForCategory(reports, categoryId);
}

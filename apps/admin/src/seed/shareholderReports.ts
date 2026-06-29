import type { Payload } from "payload";

import { DEFAULT_SHAREHOLDER_REPORTS } from "./defaultShareholderReports";

type SeedOptions = {
  force?: boolean;
};

function reportData(report: (typeof DEFAULT_SHAREHOLDER_REPORTS)[number]) {
  return {
    title: report.title,
    slug: report.slug,
    category: report.category,
    description: report.description,
    publishedAt: report.publishedAt,
    format: report.format,
    fileSizeLabel: report.fileSizeLabel,
    status: "published" as const,
  };
}

export async function seedShareholderReports(
  payload: Payload,
  options: SeedOptions = {},
): Promise<number> {
  let changed = 0;

  for (const report of DEFAULT_SHAREHOLDER_REPORTS) {
    const existing = await payload.find({
      collection: "shareholder-reports",
      where: { slug: { equals: report.slug } },
      limit: 1,
      overrideAccess: true,
    });

    const doc = existing.docs[0];
    const data = reportData(report);

    if (doc) {
      if (!options.force) {
        continue;
      }

      await payload.update({
        collection: "shareholder-reports",
        id: doc.id,
        data,
        overrideAccess: true,
      });
    } else {
      await payload.create({
        collection: "shareholder-reports",
        data,
        overrideAccess: true,
      });
    }

    changed += 1;
  }

  return changed;
}

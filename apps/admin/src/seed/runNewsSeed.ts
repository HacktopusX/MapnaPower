import { getPayload } from "payload";
import config from "@payload-config";

import { seedNews } from "./news";

const force = process.argv.includes("--force");

const payload = await getPayload({ config });
const changed = await seedNews(payload, { force });

if (changed > 0) {
  console.log(`[seed] News: ${changed} article(s) ${force ? "upserted" : "created"}.`);
} else {
  console.log("[seed] News: all default articles already present — skipped. Pass --force to upsert.");
}

process.exit(0);

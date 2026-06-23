import { getPayload } from "payload";
import config from "@payload-config";

import { seedNavigation } from "./navigation";

const force = process.argv.includes("--force");

const payload = await getPayload({ config });
const seeded = await seedNavigation(payload, { force });

if (seeded) {
  console.log("[seed] Navigation global populated with default menu items.");
} else {
  console.log("[seed] Navigation already has items — skipped. Pass --force to overwrite.");
}

process.exit(0);

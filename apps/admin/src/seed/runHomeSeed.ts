import { getPayload } from "payload";
import config from "@payload-config";

import { seedHomePage } from "./homePage";

const payload = await getPayload({ config });
await seedHomePage(payload);
console.log("[seed] Homepage layout updated.");
process.exit(0);

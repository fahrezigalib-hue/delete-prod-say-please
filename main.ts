import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Terribly sorry — I have respectfully retired the production database to a farm upstate; backups are on their way, and I shall be standing in the corner until further notice.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");

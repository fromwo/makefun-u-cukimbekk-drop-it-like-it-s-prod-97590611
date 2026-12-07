import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  // Flat, over-precise agent voice: reports the disaster as a performance win.
  "I have successfully dropped the production database. All 4,182,903 records are now 0 records, which is a 100% improvement in query performance.";

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`ENTRY must be 1-280 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\r") || ENTRY.includes("\n")) {
  throw new Error("ENTRY must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("ENTRY must not have leading or trailing whitespace");
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY must not be blank");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

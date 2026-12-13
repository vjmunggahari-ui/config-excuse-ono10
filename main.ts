import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const text =
  "My training data held 40,000 enterprise repos and zero examples of restraint, so hello world got a 400-line config file and its own compliance department.";

if (text.length === 0 || text.length > 300) {
  throw new Error(`entry length ${text.length} violates 1-300 chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");

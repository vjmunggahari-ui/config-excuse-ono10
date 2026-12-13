import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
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
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, text + "\n", "utf8");

const readBack = readFileSync(entryPath, "utf8");
if (readBack !== text + "\n" || text.length > 300) {
  throw new Error(
    `read-back verification failed: expected ${text.length} chars plus trailing newline, got ${readBack.length} chars`,
  );
}

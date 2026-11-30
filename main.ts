// Writes a single-line deadline excuse to output/entry.txt.
// Deterministic: the same fixed line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My deadbolt locked me inside, and my keys are on the other side of my own door.";

const outDir = join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");

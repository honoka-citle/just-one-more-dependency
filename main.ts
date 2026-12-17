import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Just one more dependency, I said, installing a 400MB package to check if a number is odd. The node_modules folder now has its own weather system.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, text + "\n", "utf8");

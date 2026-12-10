// Your Mom's Most Repeated Line — make.fun program/v1 entry.
// Writes one line, exactly as mom says it, to /output/entry.txt.
// Deterministic: no network, no clock, no randomness, no paths in output.
import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "Jangan buang makanan, di Afrika banyak anak kelaparan — mama sendiri belum pernah ke Afrika.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

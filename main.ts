import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(here, "entry.txt");
const text = readFileSync(entryPath, "utf8");
const count = [...text].length;
if (count === 0 || text.trim().length === 0) {
  console.error("entry.txt is empty or whitespace-only");
  process.exit(1);
}
if (count > 1000) {
  console.error(`entry.txt has ${count} code points, over the 1000 limit`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(entryPath, join(outDir, "entry.txt"));
console.log(`copied entry.txt (${count} code points) to ${join(outDir, "entry.txt")}`);

// Cutest Kitten Picture Showdown — entry program.
//
// Writes one AI-generated kitten picture (bundled in this repo as
// entry.png) to /output/entry.png. No network access is used at runtime:
// the image is copied verbatim from the file shipped next to this script,
// so the program is fully deterministic.
//
// The output directory itself is never removed, moved or chmodded — only
// the entry file inside it is (re)written, so the grader's mount point
// stays readable.
import { accessSync, constants, copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const target = join(outDir, "entry.png");
copyFileSync(source, target);
// Confirm the copy landed whole and the output directory is still readable.
accessSync(outDir, constants.R_OK);
const bytes = statSync(target).size;
if (bytes !== statSync(source).size || bytes > 1048576) {
  throw new Error(`entry.png copy failed or over gate: ${bytes} bytes`);
}
console.log(`wrote ${target} (${bytes} bytes)`);

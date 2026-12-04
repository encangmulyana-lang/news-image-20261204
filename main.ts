// news-image-20261204: copy the bundled front-page image to the output dir.
// Deterministic, standard library only, no network. The image is drawn once
// at build time (a newspaper front page for Friday 4 December 2026) and
// shipped in this repository as entry.png; this program just copies it.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576; // 1 MiB gate limit
const MAX_PX = 1024; // 1024 by 1024 gate limit

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const dest = join(outDir, "entry.png");

if (!existsSync(src)) {
  console.error(`missing bundled image: ${src}`);
  process.exit(1);
}

const size = statSync(src).size;
if (size > MAX_BYTES) {
  console.error(`image too large: ${size} bytes exceeds ${MAX_BYTES}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dest);

// Read the PNG header to confirm the declared dimensions fit the gate.
const buf = readFileSync(dest);
if (buf.length < 24 || buf.readUInt32BE(16) > MAX_PX || buf.readUInt32BE(20) > MAX_PX) {
  console.error("image dimensions exceed 1024x1024");
  process.exit(1);
}
console.error(`wrote ${dest} (${size} bytes)`);

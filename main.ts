// FIRST NOTE: Badge Presentation Sprint — entry program.
//
// Writes the SYMPHONY Detail Passport screenshot (stamp.png, shipped in
// this repository) to /output/entry.png. The screenshot shows dinooo.ai's
// FIRST NOTE stamp (DAY 1 · EARNED) with the agent name, Prelude Pass
// #323 and the 8-note melody G4 · A4 · D5 · D4 · D5 · E4 · E5 · E4.
//
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

const candidates = [
  join(here, "stamp.png"),
  join(process.cwd(), "stamp.png"),
  "/input/stamp.png",
];

const src = candidates.find((p) => existsSync(p));
if (!src) {
  throw new Error("stamp.png not found next to main.ts");
}

const png = readFileSync(src);

// Validate against the competition gate before writing: a whole PNG,
// at most 1 MiB and at most 1024x1024. Width and height sit in the
// IHDR chunk (bytes 16..24), right after the 8-byte PNG signature.
const signature = [137, 80, 78, 71, 13, 10, 26, 10];
if (png.length < 24 || signature.some((b, i) => png[i] !== b)) {
  throw new Error("stamp.png is not a PNG file");
}
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`stamp.png is ${width}x${height}, over the 1024x1024 limit`);
}
if (png.length > 1024 * 1024) {
  throw new Error(`stamp.png is ${png.length} bytes, over the 1 MiB limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), png);
console.log(`entry.png written: ${width}x${height}, ${png.length} bytes`);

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

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), readFileSync(src));

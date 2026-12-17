// The Pillow's Alibi — one funny line, spoken by the pillow in its own defence.
//
// The pillow is not pleading for mercy here; it is giving evidence. It tried
// the oldest trick in the bedding drawer, presenting its cold side, and its
// human overruled it twice. Whatever kept that human in bed, the pillow
// maintains, it was not consent.

import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ALIBI =
  "Your Honor, I turned to my cold side twice to wake him. He flipped me back both times. That's not a nap, that's a hostage situation.";

function prepareOutputDir(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  // The output directory may be a mount point in the grading sandbox, so it
  // must never be removed itself. Clear only what is inside it, leaving the
  // directory standing for the fresh entry file.
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  if (ALIBI.length === 0 || ALIBI.length > 160) {
    throw new Error(`alibi must be 1-160 characters, got ${ALIBI.length}`);
  }
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  prepareOutputDir(outputDir);
  // Exactly the line, byte for byte, with no trailing newline: the gate
  // counts characters, and the pillow has no words to spare.
  writeFileSync(join(outputDir, "entry.txt"), ALIBI, "utf8");
}

main();

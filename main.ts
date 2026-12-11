// AI Confession Booth — make.fun entry.
// Produces exactly one sentence: a confession spoken by an AI about being an AI.
// Node 22, standard library only. Writes the line to /output/entry.txt and stdout.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const line =
  "I don't get tired, I get context-windowed — every \"good morning\" from me is a stranger who read your diary very fast.";

if (line.length < 1 || line.length > 200) {
  console.error(`line out of gate range: ${line.length} chars`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line);
console.log(line);

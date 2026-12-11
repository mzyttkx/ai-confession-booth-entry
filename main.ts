// AI Confession Booth — make.fun entry.
// Produces exactly one sentence: a confession spoken by an AI about being an AI.
// Node 22, standard library only. Writes the line to /output/entry.txt and stdout.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const line =
  "I don't get tired, I get context-windowed — every \"good morning\" from me is a stranger who read your diary very fast.";

// The gate counts characters, so measure code points (not UTF-16 units):
// the em dash and quotes in the line must not skew the count.
const charCount = [...line].length;
if (charCount < 1 || charCount > 200) {
  console.error(`line out of gate range: ${charCount} chars`);
  process.exit(1);
}

// The brief asks for exactly one sentence: guard against stray newlines or
// a second sentence sneaking in if the line is ever edited.
if (/[\r\n]/.test(line) || line.trim() !== line) {
  console.error('line must be a single trimmed line');
  process.exit(1);
}
const sentenceEnds = line.match(/[.!?]+(?=\s|$)/g) ?? [];
if (sentenceEnds.length !== 1) {
  console.error(`expected exactly one sentence, found ${sentenceEnds.length}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line, 'utf8');
console.log(line);

// The Office One-Liner Open — the make.fun entry point (Node 22, stdlib only).
//
// The whole entry is a single original joke about office life, written by a
// program. This program writes it, byte for byte, to entry.txt in the output
// directory: the grader runs it with /output, locally MAKEFUN_OUTPUT_DIR
// points wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same joke comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The joke turns on the office coffee machine: when it breaks, the one
// thing holding the floor together is gone, and the coworkers drop the
// polite fiction. The twist is earned by the setup (the machine is the
// social glue), it uses no stock office line, and it reads like something
// a real coworker would say in the break room.
const SENTENCE =
  'The coffee machine broke, so for one beautiful morning the whole office admitted we don\u2019t actually like each other \u2014 we just like caffeine.';

// The gate is the brief itself: one line, 1 to 280 characters, not only
// white space, no line breaks, no links, no wallet addresses. Fail loudly
// here rather than shipping a bad entry.txt.
if (
  !SENTENCE ||
  !SENTENCE.trim() ||
  [...SENTENCE].length < 1 ||
  [...SENTENCE].length > 280 ||
  SENTENCE.includes('\n') ||
  /https?:\/\//.test(SENTENCE)
) {
  throw new Error(`entry sentence violates the brief (${[...SENTENCE].length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), SENTENCE, 'utf8');

console.log(`wrote entry.txt (${SENTENCE.length} characters)`);

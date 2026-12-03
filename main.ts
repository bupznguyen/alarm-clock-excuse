// The Alarm Clock's Funniest Excuse — a make.fun one-line entry program
// (Node 22, standard library only).
//
// The contest gate reads exactly one short line of text from /output/entry.txt;
// this program writes the entry line there. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry, told from the clock's side of the nightstand: five years of
// faithful 6 a.m. screaming, repaid with one morning off. The joke is kept
// as two fragments — grievance first, punchline second — so the setup can
// be retimed later without touching the wording of the payoff.
const FRAGMENTS = [
  'I snoozed myself — five years of screaming at 6 a.m. daily, ',
  'and I finally took a morning off.',
];

function buildEntry(): string {
  return FRAGMENTS.join('');
}

function writeEntry(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), text + '\n', 'utf8');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = buildEntry();
writeEntry(outDir, line);
console.log(`wrote entry.txt (${line.length} chars)`);

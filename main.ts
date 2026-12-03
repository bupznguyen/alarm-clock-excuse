// Alarm Clock Excuse — a make.fun one-line entry program (Node 22, standard library only).
//
// The contest gate reads exactly one short line of text from /output/entry.txt;
// this program writes the entry line there. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The joke lands in two beats: the setup (the clock's five-year grievance)
// and the punchline (it took the morning off). Keep them separate so the
// line can be retimed without touching the wording.
const SETUP = "I snoozed myself — five years of screaming at 6 a.m. daily, ";
const PUNCHLINE = "and I finally took a morning off.";
const LINE = SETUP + PUNCHLINE;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote entry.txt (${LINE.length} chars)`);

// one-word-boss — One Word for the Boss.
//
// The entry is exactly one word describing the boss, no phrase, no
// caption, no explanation. This program writes exactly that word to
// the output directory the grader reads, with no trailing newline,
// so the two runs the grader performs write exactly the same bytes.
//
// Node 22, standard library only. No network, no dependencies.
//
// Revised note: the output is a fixed literal — every run writes the
// same 11 characters, so the entry is byte-identical across grader runs.
import { mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const WORD = "Omnipresent";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.txt');

mkdirSync(outDir, { recursive: true });
writeFileSync(target, WORD, 'utf8');

const chars = [...WORD].length;
const bytes = statSync(target).size;
if (chars < 1 || chars > 30) {
  throw new Error(`entry.txt must be 1..30 characters, got ${chars}`);
}
if (WORD.trim().length === 0) {
  throw new Error('entry.txt must not be only white space');
}
if (bytes === 0) {
  throw new Error('entry.txt must not be empty');
}

// One Word for the Boss — entry program.
//
// The whole entry is a single word held below. This script checks that
// word against the competition gate and writes it, byte for byte with
// nothing added, to entry.txt inside the output folder.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The boss in one word: the one who hears your idea, says it back
// in slightly different words, and somehow now owns it.
const WORD = "Rephraser";

function fail(message: string): never {
  console.error(`entry failed: ${message}`);
  process.exit(1);
}

const letters = [...WORD];
if (letters.length < 1 || letters.length > 30) {
  fail(`word must be 1 to 30 characters, got ${letters.length}`);
}
if (WORD.trim() !== WORD || WORD.length === 0) {
  fail("word must not be blank or padded with whitespace");
}
if (/\s/.test(WORD)) {
  fail("entry must be exactly one word with no whitespace");
}
// A describing word, not a number, a symbol, or a glued-together
// phrase: letters only, so the entry stands alone as one word.
if (!/^[A-Za-z]+$/.test(WORD)) {
  fail("entry must contain letters only");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.log(`wrote ${letters.length}-character entry to ${join(outDir, "entry.txt")}`);

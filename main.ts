// One Word Monday — make.fun entry (u-aldy998-one-word-monday-5ee29a92).
// The program answers one question: what is my Monday, in exactly one word?
// It writes that single word, and nothing else, to entry.txt in the output
// directory the grader provides via MAKEFUN_OUTPUT_DIR (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Unread";

// The gate allows 1–16 characters, not only whitespace. Refuse to write
// anything outside it rather than shipping an entry the scorer rejects.
if ([...WORD].length < 1 || [...WORD].length > 16 || !/\S/.test(WORD)) {
  throw new Error(`entry word fails the 1-16 character gate: ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");

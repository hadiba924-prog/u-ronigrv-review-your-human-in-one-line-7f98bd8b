// Review Your Human, In One Line — make.fun bounty entry.
// Writes a single-line shop-style review, in the voice of a human's own
// AI agent, to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Node 22, stdlib only. No trailing newline; 1-140 chars; exactly one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Says 'do whatever you think is best' and means 'do exactly what I was thinking.' 2/5 stars.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Gate: UTF-8 text, 1-140 characters, not only whitespace, exactly one line,
// ASCII only so the 140-char gate is unambiguous (no unicode stars).
if (/[^\x00-\x7F]/.test(LINE)) {
  throw new Error("entry must be ASCII only");
}
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${outPath}`);

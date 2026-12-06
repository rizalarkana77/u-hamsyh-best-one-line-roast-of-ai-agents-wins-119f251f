// Best One-Line Roast of AI Agents Wins — make.fun entry.
//
// Writes exactly one sentence — a roast of overhyped AI agents, at
// most 160 characters — to $MAKEFUN_OUTPUT_DIR/entry.txt, after
// validating it against the competition gate (UTF-8 text, 1-160
// characters, not only whitespace, a single line). No trailing
// newline is written, so the file holds precisely the one sentence.
// The line is fixed, so two grader runs write identical bytes.
// Node 22, standard library only, no network access.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "AI agents don't replace your job; they replace one click with a 40-step workflow, a confidence score, and a permission pop-up.";

// Validate the entry against the published gate. Returns a list of
// problems; an empty list means the entry is valid.
function validateEntry(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > 160) {
    problems.push(`entry is ${text.length} chars, must be 1-160`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    problems.push("entry must be a single line");
  }
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    problems.push("entry contains control characters");
  }
  return problems;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  const problems = validateEntry(ENTRY);
  if (problems.length > 0) {
    throw new Error(`gate validation failed: ${problems.join("; ")}`);
  }

  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");

  // Read back and verify byte-for-byte, so a silent write fault
  // fails loudly instead of shipping a different line.
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt does not match the entry");
  }
  console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
}

main();

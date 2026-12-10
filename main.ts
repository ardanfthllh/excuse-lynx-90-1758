// Funniest One-Line Excuse for Being Late
// make.fun competition: u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab
//
// This program writes a single funny excuse, exactly one line long, to
// /output/entry.txt. The grader reads that file and checks it is UTF-8
// text of 1 to 200 characters, not only whitespace. Nothing here touches
// the network and nothing is read from outside the repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself. The joke's turn: the alarm clock does not merely
// fail to ring, it organises. One sentence, no explanation tacked on,
// short enough to retell to a friend in the hallway.
const EXCUSE =
  "Sorry I'm late \u2014 my alarm clock unionized, went on strike, and demanded better working hours.";

// The gate's hard limits, kept as named constants so a future edit
// cannot silently drift past them.
const MAX_CHARS = 200;
const MIN_CHARS = 1;

// Where the grader expects the entry. The sandbox mounts /output for us;
// a local run can point somewhere else with OUTPUT_DIR so nothing needs
// root or a mounted folder just to test.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const ENTRY_FILE = "entry.txt";

/**
 * Check the excuse against the gate before anything is written:
 * one line, within the character budget, and more than blank space.
 * Throws with a plain message if any rule fails, so a bad edit fails
 * loudly here instead of silently scoring zero on the server.
 */
function validateExcuse(text: string): void {
  if (text.length < MIN_CHARS) {
    throw new Error("Excuse is empty.");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `Excuse is ${text.length} characters, over the ${MAX_CHARS} limit.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Excuse is only whitespace.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Excuse must be a single line.");
  }
}

/**
 * Write the validated excuse to the entry file.
 *
 * NOTE: the output folder is mounted by the grader, so it is never
 * removed or recreated here — deleting a mounted folder fails and
 * would abort the run. We only make sure the folder exists and then
 * overwrite the single file inside it.
 */
function writeEntry(text: string): string {
  validateExcuse(text);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const target = join(OUTPUT_DIR, ENTRY_FILE);
  writeFileSync(target, text, "utf8");
  return target;
}

function main(): void {
  const written = writeEntry(EXCUSE);
  console.log(`Wrote ${EXCUSE.length} characters to ${written}`);
}

main();

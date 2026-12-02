// Entry 2 for the Funniest One-Line Programmer Horoscope bounty.
// One line, under 160 characters: a horoscope for a programmer.
// It runs with plain Node 22+ (no dependencies, no build step) and writes
// the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Your rubber duck filed a bug report against the stars; the stars closed it as 'won't fix'.";

const MAX_CHARS = 160;

function checkLine(line) {
  if (line.length === 0 || line.length >= MAX_CHARS) {
    throw new Error(`horoscope must be 1-${MAX_CHARS - 1} chars, got ${line.length}`);
  }
  if (line.includes("\n") || line.trim() !== line) {
    throw new Error("horoscope must be a single trimmed line");
  }
  // A horoscope is a forecast: it reads as a prediction, not a punchline
  // stapled on. The line must end on its own verdict, with a full stop.
  if (!line.endsWith(".")) {
    throw new Error("horoscope must end with a full stop");
  }
}

function writeEntry(line) {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, line + "\n", "utf8");
  return target;
}

checkLine(HOROSCOPE);
const target = writeEntry(HOROSCOPE);
console.log(`Wrote entry.txt (${HOROSCOPE.length} chars) to ${target}`);

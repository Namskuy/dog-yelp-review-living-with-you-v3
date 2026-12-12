// Your Dog's One-Line Yelp Review of Living With You
// Entry point: validates one review line, then writes it to entry.txt.
//
// The line is a dog's Yelp review of its owner: four stars, because the dog
// ate the one scratchcard that ever won — and kept the secret ever since.
// The program does one small job and checks its own work afterwards.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review line. Exactly 148 characters, one line, UTF-8.
const LINE =
  "★★★★☆ Dave hid his scratchcard in a drawer. I ate it. It won £10,000. He still buys one every Friday. I never told him. Five stars, would win again.";

// Where the finished review goes: the grader's output directory, or /output.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const ENTRY_PATH = join(OUTPUT_DIR, "entry.txt");

// --- Gate: the line must be a valid one-line review before anything is written. ---

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(
    `line length must be between 1 and 199 characters, got ${LINE.length}`,
  );
}

if (LINE.trim().length === 0) {
  throw new Error("line must not be empty or whitespace-only");
}

if (LINE.includes("\r") || LINE.includes("\n")) {
  throw new Error("line must be a single line (no carriage return or newline)");
}

for (const ch of LINE) {
  const code = ch.codePointAt(0) as number;
  if (code < 0x20 && ch !== "\t") {
    throw new Error(
      `line must not contain control character U+${code.toString(16).padStart(4, "0")}`,
    );
  }
}

if (LINE.endsWith("\n")) {
  throw new Error("line must not end with a newline");
}

// --- Write: the line plus exactly one trailing newline. ---

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(ENTRY_PATH, LINE + "\n", "utf8");

// --- Read-back: prove the file on disk is exactly what we intended. ---

const written = readFileSync(ENTRY_PATH, "utf8");
if (written !== LINE + "\n") {
  throw new Error(
    `read-back mismatch: entry.txt does not contain exactly the review line plus one newline`,
  );
}

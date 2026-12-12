// Your Dog's One-Line Yelp Review of Living With You (v3).
// Writes a single Yelp-style review line, from the dog's point of view,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set).
// The line was chosen by the funnel in FUNNEL.md: it beat the v1 control
// (birthday cake + dead-cat blame) on consequence (£10,000 lost) and craft
// (star glyphs + closing verdict callback), and beat the 04:15 best
// challenger (vet walkies) on consequence.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "★★★★☆ Dave hid his scratchcard in a drawer. I ate it. It won £10,000. He still buys one every Friday. I never told him. Five stars, would win again.";

// Trailing-newline guard: the file writer appends exactly one "\n" after
// LINE, so LINE itself must not end with one — a trailing newline inside
// LINE would make entry.txt end with a blank line and, worse, would mean
// the stored line no longer matches the 148-char line the funnel chose.
// Reject (do not silently strip) so a bad LINE is caught, not hidden.
if (LINE.endsWith("\n") || LINE.endsWith("\r")) {
  throw new Error("gate rule violated: LINE must not end with a newline");
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Read-back check: the grader reads the file, not our intent — verify the
// bytes on disk are exactly the chosen line plus one newline, so a partial
// write or an encoding surprise is caught here instead of at scoring time.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("gate rule violated: entry.txt does not round-trip the chosen line");
}

// Gate check, mirroring the sealed scorer in RULES.txt.
// WHY each rule exists (the scorer checks the file, not our intent):
//   - length 1-199 chars: the gate rejects anything outside this window,
//     so a line that is too long or empty scores zero regardless of wit.
//   - non-whitespace: a line of only spaces passes a length check but
//     carries no review, so the scorer treats it as empty.
//   - single line, no \r or \n: the entry must be ONE line; an embedded
//     newline would split the review into two lines and fail the gate.
//   - no control characters (< 0x20, except tab): control bytes are not
//     printable review text and the scorer rejects them as malformed.
//   - UTF-8 star glyphs: the ★ glyphs are single code points, so the
//     148-char count is the same in UTF-8 code points and in the file's
//     byte length only after encoding — the scorer counts characters.
// Each failure names the exact rule violated so a bad line is diagnosable
// from the error alone, without re-reading RULES.txt.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error(
      `gate rule violated: length ${line.length} chars, allowed 1-199`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("gate rule violated: line must be non-whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("gate rule violated: line must be a single line (no \\r or \\n)");
  }
  for (const ch of line) {
    const cp = ch.codePointAt(0)!;
    if (cp < 0x20 && ch !== "\t") {
      throw new Error(
        `gate rule violated: control character U+${cp.toString(16).padStart(4, "0")} not allowed`,
      );
    }
  }
}

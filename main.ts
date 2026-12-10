// Shower Curtain Wrestling
// "Attacked" is doing the heavy lifting: it makes the curtain the aggressor, so losing to "a piece of plastic" reads as a real defeat, not a slip.
// Entry for the make.fun bounty "The Funniest One-Line Excuse for Being
// Late" (u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010).
//
// The excuse: a shower curtain turns on its owner mid-shower. The joke
// is the mismatch of scale — a grown person losing a wrestling match to
// a flimsy sheet of plastic, before 8 a.m., with no dignity left to
// salvage. It is a small, ordinary, household-object disaster, not
// traffic, not an alarm, not a pet, and not a vehicle.
//
// The line is 105 characters, inside the bounty's 120-character cap.
// The program writes exactly this line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt), UTF-8, no trailing newline.
// The curtain had home advantage: it was already wet, slippery, and knew every corner of the tub.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My shower curtain attacked me mid-shower and I lost a wrestling match to a piece of plastic before 8 a.m.";

// The bounty caps an entry at 120 characters; fail loudly instead of
// ever writing an over-long line.
if (LINE.length > 120) {
  throw new Error(`entry is ${LINE.length} characters, over the 120 limit`);
}

// One line means one line, so any embedded newline fails the run
// instead of shipping a broken entry.
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// The grader reads /output as a different user, so the entry must be
// world-readable even under a restrictive umask.
chmodSync(outPath, 0o644);

// Funniest One-Line Excuse for Hitting Snooze
//
// Drafting notes (15+ candidates were scored on instant laugh,
// specificity, a twist landing on the final words, and originality):
// runners-up included blaming last night's optimistic self who set the
// alarm, a blanket that had just proposed, and eyelids on strike.
// The winner below scored best on charm and originality: it sounds like
// a real sleepy person bargaining, and the joke keeps building to the
// last three words instead of peaking early.
//
// Polish iteration 1: tightened "before I perform it all day" to
// "before I have to perform it all day" so the dread feels compulsory.
// Polish iteration 2: moved the plea up front and used a colon, so the
// excuse reads as one clean breath with no run-on burying the punchline.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Please, five more minutes: I need to rehearse being a person before I have to perform it all day.";

// The bounty gate: UTF-8 text of 1 to 200 characters in /output/entry.txt.
// Verified locally: this line is 97 characters, one line, exit code 0.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");

console.log(line);

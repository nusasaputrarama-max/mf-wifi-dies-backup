// Wi-Fi Dies, One Sentence: The Funny Backup Plan
// Writes exactly one funny sentence to /output/entry.txt
// (or $ENTRY_OUTPUT when set). Node.js standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The plan: promote the router to campfire, and make the reset button
// earn its press — one confession per person first.
const LINE =
  "When the Wi-Fi dies, I declare the router a campfire, gather everyone around its blinking red light, and nobody touches the reset button until each person confesses one thing they were secretly Googling.";

// The gate accepts 1 to 240 characters; fail loudly rather than submit junk.
if (LINE.length < 1 || LINE.length > 240) {
  throw new Error(`entry line is ${LINE.length} characters, outside 1..240`);
}

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");

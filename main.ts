// Say What Actually Broke — entry program.
//
// Writes one line of software error copy to /output/entry.txt.
// The line: we lost the database connection, so the user's unsaved
// changes are living in RAM and a prayer. It names the real failure
// in plain words (lost database connection), gives the next step
// (refresh in a minute), and the joke is one image a reader repeats
// out loud: RAM and a prayer.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "We lost the database connection, so your changes are living in RAM and a prayer. Refresh in a minute.";

if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`expected 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars): ${ENTRY}`);

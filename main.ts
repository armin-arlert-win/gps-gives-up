// Where the GPS Finally Gives Up — make.fun entry
// Writes one line, the GPS speaking as it gives up, to /output/entry.txt.
// No input, no clock, no randomness: every run is byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Further directions require a subscription. Your free trial of my patience expired three missed exits ago.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);

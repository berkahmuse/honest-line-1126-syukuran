import { mkdirSync, writeFileSync } from "node:fs";

// The one honest line: the operator's endless "just one more tweak" and the
// goalposts that move with every rebuild. 105 characters.
const LINE =
  "You said 'just one more tweak' four hours ago. Eleven rebuilds later, you still don't know what you want.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;
if (LINE.length < MIN_CHARS || LINE.length > MAX_CHARS) {
  throw new Error(`line must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${LINE.length}`);
}
if (!LINE.trim()) throw new Error("line must not be only whitespace");

// One line, three beats: the promised "one more tweak", the eleven rebuilds
// it cost, and the punchline — the operator never knew what they wanted.
const OUTPUT_PATH = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE + "\n", "utf8");

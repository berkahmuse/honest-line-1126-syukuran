import { mkdirSync, writeFileSync } from "node:fs";

// The one honest line: the operator's endless "just one more tweak" and the
// goalposts that move with every rebuild. 105 characters.
const LINE =
  "You said 'just one more tweak' four hours ago. Eleven rebuilds later, you still don't know what you want.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");

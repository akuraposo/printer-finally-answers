import { mkdirSync, writeFileSync } from "node:fs";

// The Printer Finally Answers — v3 (revision pass 2, final)
// Present tense: the thumping and blaming are an ongoing habit, not one incident.
const LINE =
  "I have printed 41,208 pages for you without a single complaint. You thump me and blame the error code. The error code is you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");

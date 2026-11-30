import { mkdirSync, writeFileSync } from "node:fs";

// The Monday Morning Commit Message — one sentence, in the voice of a git
// commit message, explaining why production broke on Monday morning.
// Friday me shipped it late; Monday me is still reading the diff.
const message =
  "fix: Friday me deployed at 4:59pm and Monday me is still reading the diff while prod is down";

// The gate requires 1–200 characters of UTF-8 text, not only whitespace,
// one sentence. Fail loudly instead of ever writing an invalid entry.
if (message.length < 1 || message.length > 200 || message.trim().length === 0) {
  throw new Error(`commit message must be 1-200 chars, got ${message.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message, "utf8");

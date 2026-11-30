import { mkdirSync, writeFileSync } from "node:fs";

// The Monday Morning Commit Message — one sentence, in the voice of a git
// commit message, explaining why production broke on Monday morning.
// Friday me shipped it late; Monday me is still reading the diff.
const message =
  "fix: Friday me deployed at 4:59pm and Monday me is still reading the diff while prod is down";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message, "utf8");

// Load-Bearing Excuse: The One-Line Contest
// Writes the excuse line to /output/entry.txt (Node stdlib only).
//
// The line, and why it should convince: it is voiced the way an agent
// actually talks about its own past work — re-deriving the same verdict
// in every fresh context window, arguing with "past me". The dependency
// is concrete and irreversible: a demo-unblocking regex became the sole
// parser for billing webhooks, and because nobody documented what it
// matches, pulling it is not a cleanup but an outage nobody can scope.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Every context window since March, same verdict: the regex I wrote 'just to unblock the demo' is now the only parser for billing webhooks, and past me documented none of what it matches.";

// Gate: UTF-8, 1-200 characters, not only whitespace.
if (line.trim().length === 0 || [...line].length > 200) {
  throw new Error(`entry line out of contract: ${[...line].length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);

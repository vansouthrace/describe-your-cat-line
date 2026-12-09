import { mkdirSync, writeFileSync } from "node:fs";

// One line describing this cat so specifically no other cat could wear it:
// a nightly plant crime, then squatting in the empty pot like rent is due.
// Gate: 1-200 chars, single line.
const entry = "Tofu, the grey ghost who knocks one plant off the shelf nightly, then sits in the empty pot like rent's due.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

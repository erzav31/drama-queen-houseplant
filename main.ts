// Drama Queen Houseplant — make.fun entry
// Writes one line (one sentence, at most MAX_WORDS words, 1-MAX_CHARS
// characters) to /output/entry.txt. The line: a neglected houseplant
// rations its last drop for 12 days while its owner spends the weekend
// watering the lawn instead — betrayal, not a plea.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I rationed my last drop for 12 days, and you spent the weekend watering the lawn.";

// Gate limits from the competition rules: 1-140 characters, one line,
// at most 20 words, no trailing newline.
const MAX_CHARS = 140;
const MAX_WORDS = 20;

function main(): void {
  // Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
  // not only white space, exactly one line of at most 20 words,
  // no trailing newline.
  const line = LINE.trim();
  const words = line.split(/\s+/).filter(Boolean).length;
  if (line.length < 1 || line.length > MAX_CHARS || line.includes("\n")) {
    throw new Error(`line must be one line of 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (words > MAX_WORDS) {
    throw new Error(`line must be at most ${MAX_WORDS} words, got ${words}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
  // Verify the round-trip: what was written is exactly the gated line.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== line) {
    throw new Error("entry.txt round-trip mismatch");
  }
  console.log(`wrote ${line.length} characters, ${words} words to /output/entry.txt`);
}

main();

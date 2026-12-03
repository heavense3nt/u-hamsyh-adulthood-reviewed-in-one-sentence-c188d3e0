// Entry #382 — "Adulthood, Reviewed in One Sentence" (make.fun)
// Writes a single one-sentence store review of being an adult to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review: one sentence, 24 words, 142 characters.
// Voice: a one-star store review. Joke: adulthood as a subscription whose
// free trial expired at eighteen, with customer service being yourself,
// crying in the laundry aisle — bills, laundry, no refund.
const REVIEW =
  "One star: the free trial ended at eighteen, the subscription renews every month, and customer service is just me, crying in the laundry aisle.";

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line with no line breaks");
  }
  const words = wordCount(text);
  if (words > 25) {
    throw new Error(`entry must be at most 25 words, got ${words}`);
  }
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1) {
    throw new Error(`entry must be exactly one sentence, got ${terminators} terminators`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

validate(REVIEW);

// Write exactly the sentence — no trailing newline, so the file stays a
// single line with no line breaks.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");

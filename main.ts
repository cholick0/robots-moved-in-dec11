import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Chosen from drafts.md: one specific chore (laundry day), escalating beats,
// and a closing twist — the machine hides the shirt its owner wears to
// argue with it — that could only belong to this joke.
const line =
  "Laundry day belongs to the washing machine now: it folds everything, pairs my socks by emotional compatibility, and hides the shirt I wear when I argue with it.";

// Competition gate: UTF-8 text of 1 to 240 characters, not only white space,
// and a single line. Character count follows Unicode code points.
const charCount = [...line].length;
if (
  charCount < 1 ||
  charCount > 240 ||
  line.trim().length === 0 ||
  line.includes("\n")
) {
  throw new Error(
    `entry line fails the gate: ${charCount} characters (must be 1-240, one non-blank line)`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

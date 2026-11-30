import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest excuse for skipping a meeting, exactly 129 characters.
// The joke's twist is the parrot: it doesn't just copy the boss's voice,
// it has learned the boss's job — cancelling meetings, starting with this one.
// Written as one fixed line so both grader runs produce byte-identical output.
const EXCUSE =
  "Sorry \u2014 my neighbour's parrot learned to imitate my boss and has been cancelling my meetings all morning, starting with this one.";

// The sealed gate requires entry.txt to be UTF-8 text of 1 to 140
// characters, not only white space. Fail loudly here rather than
// shipping an invalid entry that can never be judged. Count code
// points (not UTF-16 units) so the em dash counts as one character,
// matching how the gate measures the line.
const length = [...EXCUSE].length;
if (length < 1 || length > 140) {
  throw new Error(
    `excuse must be 1-140 characters, got ${length}`,
  );
}
if (EXCUSE.trim().length === 0) {
  throw new Error("excuse must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, EXCUSE, "utf8");
chmodSync(outFile, 0o644);

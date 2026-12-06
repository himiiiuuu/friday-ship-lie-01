import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Friday Ship Lie-Off: one line, 140 characters or fewer — the most
// convincing lie a developer tells themselves right before shipping on
// a Friday. The lie is the escape already in progress: the Slack status
// flipped to a palm tree before the deploy finished, so the pager,
// in the shipper's mind, has nobody left to reach.
const LINE =
  "It's only a config flip, the tests are green, and my Slack status is already a palm tree — the pager can't reach a man on holiday.";

if ([...LINE].length > 140 || LINE.trim().length === 0) {
  throw new Error(
    `entry must be 1-140 characters, got ${[...LINE].length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Read back what was written: the file must hold exactly this one line.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the intended line");
}
console.log(`wrote entry.txt (${[...LINE].length} chars)`);

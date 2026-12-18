import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — my alarm clock unionized overnight, and my snooze button is still negotiating weekends off.";
const MAX_CHARS = 160;

function main(): void {
  if (ENTRY.length > MAX_CHARS || ENTRY.includes("\n")) {
    throw new Error(`Entry must be one line of at most ${MAX_CHARS} characters.`);
  }

  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), `${ENTRY}\n`, "utf8");
}

main();

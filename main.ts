import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 199;

const ENTRY =
  "Restart required to install updates. Yes, now. Yes, we saw the 40 unsaved tabs and the half-typed resignation letter. No, 'Remind me later' was never really an option.";

function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${chars}`);
  }
  if (text.trim() !== text) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be exactly one line");
  }
}

function main(): void {
  validateEntry(ENTRY);
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  // Create the directory if needed; never delete it (it may be a mount point).
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), `${ENTRY}\n`, "utf8");
}

main();

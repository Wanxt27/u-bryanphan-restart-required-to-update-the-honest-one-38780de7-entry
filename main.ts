import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Restart required to install updates. Yes, now. Yes, we saw the 40 unsaved tabs and the half-typed resignation letter. No, 'Remind me later' was never really an option.";

if (line.length < 1 || line.length > 199) {
  throw new Error(`entry length out of range: ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");

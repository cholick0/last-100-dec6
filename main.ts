import { writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'd buy a train ticket home and sit in my dad's kitchen while he still knows my name; even if we just watch the news in silence, being there beats being right later.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const text = LINE.trim();
  if (text.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text.length > 280) {
    throw new Error("entry exceeds 280 characters");
  }
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();

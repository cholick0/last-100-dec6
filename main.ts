import { writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'd buy a train ticket home and sit in my dad's kitchen while he still knows my name; even if we just watch the news in silence, being there beats being right later.";

const MAX_CODE_POINTS = 280;

function codePointCount(text: string): number {
  return [...text].length;
}

function validate(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const count = codePointCount(text);
  if (count < 1 || count > MAX_CODE_POINTS) {
    throw new Error(`entry must be 1..${MAX_CODE_POINTS} code points, got ${count}`);
  }
  // The whole file is the entry, so the file itself must stay within the cap.
  const bytes = Buffer.from(text, "utf8");
  if (codePointCount(bytes.toString("utf8")) > MAX_CODE_POINTS) {
    throw new Error("entry file exceeds the character cap");
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const text = LINE.trim();
  validate(text);
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();

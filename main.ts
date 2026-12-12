import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One funny line, in the Wi-Fi router's own voice: the excuse for
// dropping the connection. Deterministic, no network, stdlib only.
const LINE =
  "I didn't drop you: your 47 devices met on my 2.4GHz band and voted me out.";

// The brief caps the excuse at 200 characters, one line only, no links.
// Fail loudly rather than write an entry the judge would reject.
function validateLine(line: string): void {
  if (line.length > 200) throw new Error(`line is ${line.length} characters, over the 200 cap`);
  if (/[\r\n]/.test(line)) throw new Error("excuse must be a single line");
  if (/https?:\/\//.test(line)) throw new Error("excuse must not contain a link");
}

function resolveOutputPath(): string {
  return process.env.OUTPUT_PATH ?? "/output/entry.txt";
}

function writeEntry(): void {
  validateLine(LINE);
  const outputPath = resolveOutputPath();
  mkdirSync(dirname(outputPath), { recursive: true });
  // No trailing newline: gate counts characters, ties go to fewer bytes.
  writeFileSync(outputPath, LINE, "utf8");
  // chmod only the file we wrote, never /output itself (a root-owned mount).
  chmodSync(outputPath, 0o644);
}

writeEntry();

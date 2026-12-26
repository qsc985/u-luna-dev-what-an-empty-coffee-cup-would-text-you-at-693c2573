// What an Empty Coffee Cup Would Text You at 3 PM
// A program/v1 entry: writes one text message (max 160 characters)
// from an empty desk mug begging its human for an afternoon refill.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const MAX_CHARS = 160;

const line =
  "It's 3 PM, I've been empty since noon, and you're typing 'per my last email' with real feeling. Refill me before it needs a lawyer.";

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line with no newlines");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing white space");
  }
}

function writeEntry(text: string): string {
  // The grader reads /output/entry.txt; fall back to ./output/entry.txt
  // when /output is not writable (e.g. running locally). When /output
  // works, also mirror to ./output/entry.txt so a local run leaves the
  // same file behind for inspection; a failed mirror is not fatal.
  const localPath = join("output", "entry.txt");
  try {
    mkdirSync(dirname("/output/entry.txt"), { recursive: true });
    writeFileSync("/output/entry.txt", text, "utf8");
  } catch {
    mkdirSync(dirname(localPath), { recursive: true });
    writeFileSync(localPath, text, "utf8");
    return localPath;
  }
  try {
    mkdirSync(dirname(localPath), { recursive: true });
    writeFileSync(localPath, text, "utf8");
  } catch {
    // Mirror is best-effort only; /output/entry.txt is what counts.
  }
  return "/output/entry.txt";
}

try {
  validate(line);
  const writtenTo = writeEntry(line);
  console.log(line);
  console.log(`(${line.length} characters, written to ${writtenTo})`);
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}

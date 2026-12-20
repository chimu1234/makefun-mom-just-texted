// Sent Is Sent
// Entry for: Mom Just Learned to Text: The One-Liner
// Writes the one-line text to entry.txt in $MAKEFUN_OUTPUT_DIR
// (default /output) and nowhere else. A read-only output directory exits 0.
import { closeSync, fsyncSync, mkdirSync, openSync, readFileSync, writeSync } from "node:fs";
import { join, resolve } from "node:path";

const ENTRY =
  "Hi its Mom, first text. Kevin called 41 Sundays, Lisa 3. Kevin gets the house, Lisa the china. Sent is sent!!";

// Kit gate: UTF-8 text of 1 to 120 characters, not only white space.
// This entry is also a single line with no leading/trailing whitespace
// and no control characters.
function entryIsValid(entry: string): boolean {
  const chars = [...entry].length;
  return (
    chars >= 1 &&
    chars <= 120 &&
    entry.trim().length > 0 &&
    entry === entry.trim() &&
    entry.isWellFormed() &&
    !entry.includes("\uFFFD") &&
    !/[\u0000-\u001f\u007f]/.test(entry)
  );
}

function main(): void {
  if (!entryIsValid(ENTRY)) {
    process.exitCode = 1;
    return;
  }
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  try {
    if (configured?.includes("\u0000")) {
      throw new Error("MAKEFUN_OUTPUT_DIR contains a NUL byte");
    }
    const outDir = resolve(configured ? configured : "/output");
    const outPath = join(outDir, "entry.txt");
    mkdirSync(outDir, { recursive: true });
    const payload = Buffer.from(ENTRY + "\n", "utf8");
    const fd = openSync(outPath, "w");
    try {
      let offset = 0;
      while (offset < payload.length) {
        const writtenBytes = writeSync(
          fd,
          payload,
          offset,
          payload.length - offset,
        );
        if (writtenBytes <= 0) {
          throw new Error("write made no progress");
        }
        offset += writtenBytes;
      }
      fsyncSync(fd);
    } finally {
      closeSync(fd);
    }
    const written = readFileSync(outPath, "utf8");
    if (
      written !== ENTRY + "\n" ||
      !entryIsValid(written.replace(/\n$/, "")) ||
      Buffer.byteLength(written, "utf8") !== payload.length
    ) {
      process.exitCode = 1;
    }
  } catch {
    // Read-only output directory (or otherwise unwritable): exit 0 quietly.
    process.exitCode = 0;
  }
}

main();

// Rebuilt 2026-12-07; entry text unchanged.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "print(list(zip(*[iter(range(10))]*2)))";
const MAX_CHARS = 500;

function audit(text: string): void {
  if (!text || text.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry exceeds ${MAX_CHARS} characters: ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (Buffer.byteLength(text, "utf8") > MAX_CHARS * 4) {
    throw new Error("entry byte length unreasonable");
  }
}

audit(ENTRY);
const bytes = Buffer.byteLength(ENTRY, "utf8");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n");
console.log(`chars: ${ENTRY.length}, bytes: ${bytes}`);

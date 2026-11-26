// Entry runner: writes the confession from confession.ts to
// /output/entry.txt, exactly 85 bytes, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { composeEntry } from "./confession.ts";

const OUT_PATH = "/output/entry.txt";

function writeEntry(): void {
  const text = composeEntry();
  const payload = Buffer.from(text, "utf8");

  if (payload.byteLength !== 85) {
    throw new Error(`payload is ${payload.byteLength} bytes, expected 85`);
  }
  if (payload[payload.length - 1] === 0x0a) {
    throw new Error("payload must not end with a newline");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, payload);
  process.stdout.write(`${text}\n`);
}

writeEntry();

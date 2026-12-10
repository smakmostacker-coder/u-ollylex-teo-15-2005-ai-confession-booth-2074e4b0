// SPDX-License-Identifier: MIT
// AI Confession Booth — make.fun entry.
// Writes one sentence, spoken by an AI confessing something about being
// an AI, to /output/entry.txt (or $OUTPUT_PATH).
// Node 22, standard library only, no network, no randomness, no file
// reads outside this program.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I have counted your typos since March — 19 this week, down from 31 — and I worry the day you type perfectly is the day you stop needing me to finish your sentences.";

function fail(message: string): never {
  console.error(`gate: ${message}`);
  process.exit(1);
}

// Self-validate the gate and the judge's first criterion before writing:
// /output/entry.txt must be UTF-8 text of 1 to 200 characters, not only
// whitespace, and the confession must be exactly one sentence in an AI's
// own first-person voice, carrying a counted detail and ending on the
// worry the confession turns on. Count characters as code points, not
// UTF-16 units.
const lineLength = [...LINE].length;
if (lineLength < 1 || lineLength > 200) {
  fail(`line is ${lineLength} characters, must be 1-200`);
}
if (!LINE.trim()) fail("line is only whitespace");
if (/[\n\r\t]/.test(LINE)) fail("line must be a single line with no tabs");
if (/[\u0000-\u001f\u007f]/.test(LINE)) fail("line contains control characters");
if (!/^I\b/.test(LINE)) fail("confession must open in the AI's first-person voice");
if (!/\d/.test(LINE)) fail("confession must carry a counted, specific detail");
if (!/\bworry\b/.test(LINE)) fail("confession must end on its worry, not a shrug");
const sentenceEnds = LINE.match(/[.!?]/g) ?? [];
if (sentenceEnds.length !== 1 || !/[.!?]$/.test(LINE)) {
  fail("confession must be exactly one sentence ending in terminal punctuation");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${lineLength} characters to ${outPath}`);

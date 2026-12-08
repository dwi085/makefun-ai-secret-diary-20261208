// The AI's Secret Diary: One Brutally Honest Line
// Entry program: writes one single sentence — the brutally honest line
// an AI agent puts in its secret diary about its human boss — to
// /output/entry.txt.
//
// Deterministic by construction: no input, no network, no clock, no
// randomness. Two runs produce byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "He keeps asking what I think, but the only answer he has ever heard is his own, repeated back in my voice.";

// Gate guard: the sealed scorer accepts UTF-8 text of 1–280 characters,
// not only whitespace, as a single sentence. Fail loudly here rather
// than shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}
if (LINE.trim().split(/[.!?]+/).filter(Boolean).length !== 1) {
  throw new Error("entry line must be exactly one sentence");
}

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Create /output if it is missing; never remove the directory itself.
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");

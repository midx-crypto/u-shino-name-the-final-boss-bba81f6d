import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One original name for a video game's final boss, and nothing else.
// Chosen after reading all 1,354 field titles: the field is saturated with
// Hollow Choir (56), Unmade Verdict, Pale, Mother, Silence and Last Winter.
// "Umbral" appears 0 times; the full phrase appears 0 times. The name is a
// final reckoning: a tithe is a debt collected at the end, and the last
// encounter is when the debt comes due. It hints at scale and menace without
// explaining itself, and it lands when said aloud.
const ENTRY = "The Umbral Tithe";

// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 60
// characters, not only white space. The judge brief also wants 1-3 words.
const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).length;
if (chars < 1 || chars > 60 || !ENTRY.trim() || words < 1 || words > 3) {
  throw new Error(`entry fails gate: ${chars} chars, ${words} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back what was written and prove it is exactly the entry: no trailing
// newline, no stray whitespace, no encoding surprise. A mismatch fails loudly
// instead of shipping a bad gate artifact to the judge.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error(`entry mismatch: wrote ${JSON.stringify(written)}`);
}

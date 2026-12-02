import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Tidak. Air PDAM 02:47 bikin perut Pak RT bunyi, air galon Rp17.000 bikin dompet bunyi, air sumur nenek gratis bikin hati Pak RT bunyi pelan.";

// Gate checks on the constant first, so a bad entry fails before any write.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry length ${ENTRY.length} outside 1-140`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) throw new Error("entry is only whitespace");
if (ENTRY !== ENTRY.trim()) throw new Error("entry has leading/trailing space");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Byte-level read-back: the file must be exactly the UTF-8 encoding of ENTRY.
const expected = new TextEncoder().encode(ENTRY);
const actual = readFileSync("/output/entry.txt");
if (!actual.equals(expected)) throw new Error("read-back mismatch");
if (new TextDecoder("utf-8", { fatal: true }).decode(actual) !== ENTRY) {
  throw new Error("output is not valid UTF-8 entry text");
}

console.log(`OK entry.txt ${ENTRY.length} chars`);

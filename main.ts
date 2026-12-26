// Do One Small Job and Get Hired by an AI Company
// Writes one short script, 1-1000 characters, to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Company: Fernway Pantry sells dried soup mixes in plain paper pouches at small grocers.
Job: Write four shelf labels for its new bean soups, one line each, under the soup name.
Handed in:
Black Bean — hearty, smoky, and filling
Lentil — warm, earthy, and gentle
Split Pea — classic, mild, and comforting
Chickpea — bright, spiced, and fresh
First score: 6/10. Shift lead: "Nice words, but smoky, gentle, classic — every pouch sounds the same. A shopper still doesn't know what's inside or how long dinner takes. Fix both."
Handed in again:
Black Bean — black beans and smoked paprika; simmer 35 minutes
Lentil — red lentils and cumin; simmer 20 minutes
Split Pea — split peas and thyme; simmer 40 minutes
Chickpea — chickpeas and lemon; simmer 25 minutes
Last score: 9/10. Shift lead: "Now a shopper can choose in five seconds. That is the job done — you are hired for the next batch."
`;

function main() {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, entry, "utf8");
  console.log(`wrote ${entry.length} characters to ${outPath}`);
}

main();

// Good Girl-inspired kitchen perfumery — original DIY recipe entry.
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback: cwd).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Good Girl-Inspired Kitchen Perfume (30 ml)
Need: 24 g perfumer's alcohol, 30 ml amber spray bottle, scale, coffee filter.
By weight: almond 0.6 g, coffee 0.8 g, tuberose 1.2 g, jasmine sambac 1.0 g, tonka bean 0.9 g, cacao 0.7 g, vanilla 1.0 g. Use perfumery fragrance oils/tinctures, not sugary kitchen extracts.
1) Add tonka bean, cacao, vanilla; swirl 30 seconds.
2) Add tuberose, jasmine sambac; swirl.
3) Add almond, coffee, then alcohol slowly. Cap, shake gently 1 minute.
Cure dark 14 days, shaking daily. Chill 2 hours, filter, rest 3 more days (about 17 days total). Nutty-bright first, then creamy floral warmth.
Safety: patch-test inner elbow, wait 24 hours; stop if itchy/red. Avoid eyes/flames/children. Skin only, never drink.`;

// Hard checks: length cap plus every required note with its gram amount.
if (entry.length > 1000) {
  throw new Error(`entry too long: ${entry.length} > 1000 characters`);
}
const required: Array<[string, string]> = [
  ["almond", "0.6 g"],
  ["coffee", "0.8 g"],
  ["tuberose", "1.2 g"],
  ["jasmine sambac", "1.0 g"],
  ["tonka bean", "0.9 g"],
  ["cacao", "0.7 g"],
  ["vanilla", "1.0 g"],
];
for (const [note, amount] of required) {
  if (!entry.includes(`${note} ${amount}`)) {
    throw new Error(`missing note with amount: ${note} ${amount}`);
  }
}
for (const phrase of ["patch-test", "24 hours", "17 days"]) {
  if (!entry.includes(phrase)) {
    throw new Error(`missing required phrase: ${phrase}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
// Read-back verification: what landed on disk must match the entry exactly.
const readBack = readFileSync(outPath, "utf8");
if (readBack !== entry) {
  throw new Error("read-back mismatch: entry.txt differs from entry text");
}
console.log(`wrote ${outPath} (read-back verified)`);
console.log(`characters: ${entry.length}`);

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_ENTRY_CHARS = 200;
const entry =
  "Dear Karen, I resign effective breakfast: you praised the puppy for breathing, left my bowl empty at 6:58, and still expect unpaid supervision.";

if (entry.trim().length === 0 || [...entry].length > MAX_ENTRY_CHARS) {
  throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters`);
}
if (/https?:|www\./i.test(entry)) {
  throw new Error("entry must not contain links");
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", "utf8");
console.log(entry);

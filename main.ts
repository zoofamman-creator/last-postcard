import { mkdirSync, writeFileSync } from "node:fs";

// Final: a single sentence of 24 words, built on a toaster that keeps its habits and a chair left pulled out.
const card =
  "Postcard to nobody: the toaster still pops at seven, so I butter both slices and leave one to go cold, like a pulled-out chair.";

const words = card.trim().split(/\s+/).length;
if (words > 25) throw new Error(`over the 25-word limit with ${words} words`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", card, "utf8");

import { mkdirSync, writeFileSync } from "node:fs";

// Final: one sentence, 22 words, one touchable detail (streetlights), tender voice.
const card =
  "Postcard to nobody: the toaster still pops at seven, so I butter both slices and let one go cold, like a pulled-out chair.";

const words = card.trim().split(/\s+/).length;
if (words > 25) throw new Error(`too many words: ${words}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", card, "utf8");

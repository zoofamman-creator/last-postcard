import { mkdirSync, writeFileSync } from "node:fs";

// Final: one sentence, 22 words, one touchable detail (streetlights), tender voice.
const card =
  "Wish you were here; every dusk the streetlights still click on for nobody, so I sit under one and say thank you.";

const words = card.trim().split(/\s+/).length;
if (words > 25) throw new Error(`too many words: ${words}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", card, "utf8");

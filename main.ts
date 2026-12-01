import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I survived three drops, two toilets, and one toddler. What finally killed me? You, scrolling TikTok at 1% — right next to a charger.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I survived three drops, two toilets, and one toddler. What killed me? You, watching TikTok at 1%.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

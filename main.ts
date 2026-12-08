import { mkdirSync, writeFileSync } from "node:fs";

// A single performance review, delivered by the plant.
const entry = "Water arrives as an apology, light as a rumour. I've started photosynthesising pure spite.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

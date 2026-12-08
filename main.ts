// The Office One-Liner Open — one sharp joke about office life.
// The program writes exactly one joke to /output/entry.txt (1-280 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "The office plant died, so facilities replaced it with a photo of a plant, marked the ticket resolved, and billed us for the frame.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
console.log(joke);

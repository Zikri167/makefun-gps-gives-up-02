import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In 200 feet, turn left. I have been lying since the giant fiberglass rooster. That was Tuesday. You nodded. You thanked me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");

import { mkdirSync, writeFileSync } from "node:fs";

// One short joke about office life for the laugh-off.
const line =
  "Our office has an open-door policy: the door is open, the manager is out, and somehow the meeting still happens — in the hallway, with no agenda, and no survivors, forever.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);

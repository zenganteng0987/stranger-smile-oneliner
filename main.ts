import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "You have survived every awkward elevator silence, wrong-name wave, and 3am worry so far, which is a perfect record worth smiling about.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");

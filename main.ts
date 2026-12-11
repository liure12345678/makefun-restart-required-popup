import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Restart required to update: we changed almost nothing, but we'll nag you forever — restart now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

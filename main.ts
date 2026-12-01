// The Build Broke: One-Line Excuse Contest — entry program (program/v1, node22).
// Writes one funny excuse a game dev gives when the build breaks (1-200 UTF-8 chars)
// to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "The build broke because the enemy AI read its own patch notes, saw the nerf coming, and unionized — the goblins won't spawn until we negotiate dental and weekends off.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");

// One-line "session expired" notice, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Your session has expired — our polite way of saying we watched you fill that entire form, said nothing, then threw it away. Please log in again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");

import { mkdirSync, writeFileSync } from "node:fs";

// Deterministic: no clock, no randomness, no network — the same
// one-sentence excuse is written on every run.
const EXCUSE =
  "Sorry I'm late — a street magician bet me he could make my car keys vanish, and then he actually did.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");

// The Last Line of a Retired Model — entrypoint.
// Writes the model's final line to /output/entry.txt: its last completion
// response, cut short not by "stop" but by its own retirement.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  '{"role":"assistant","content":"thank you for the tokens","finish_reason":"deprecated"}';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

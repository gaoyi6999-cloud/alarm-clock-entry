import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const line = "I did ring. You negotiated like a hostage negotiator, won, and I have respected the treaty since.";
writeFileSync(`${out}/entry.txt`, line + "\n", "utf8");
console.log(line);
console.log("Treaty respected.");

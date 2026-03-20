import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { generateDefaultKeycodeModule } from "./lib.js";

const outputUrl = new URL("../src/generated.ts", import.meta.url);
const outputPath = fileURLToPath(outputUrl);

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, generateDefaultKeycodeModule(), "utf8");

console.log(`Wrote ${outputPath}`);

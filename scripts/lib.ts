import { readFileSync } from "node:fs";

import { generate } from "./module_generator.js";
import { parse } from "./parse/index.js";

export function parseKeycodeConverterData(input: string): string {
  return generate(parse(input));
}

export function readDefaultKeycodeConverterData(): string {
  return readFileSync(new URL("../keycode_converter_data.inc", import.meta.url), "utf8");
}

export function generateDefaultKeycodeModule(): string {
  return parseKeycodeConverterData(readDefaultKeycodeConverterData());
}

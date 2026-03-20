import type { ParsedKeyMap } from "../key_map.js";
import { toUpperCamelCase } from "../key_map.js";

const HEX_PATTERN = /^0x[0-9a-f]+$/i;

const USB_KEYMAP_PATTERN =
  /USB_KEYMAP\s*\(\s*(0x[0-9a-f]+)\s*,\s*(0x[0-9a-f]+)\s*,\s*(0x[0-9a-f]+)\s*,\s*(0x[0-9a-f]+)\s*,\s*(0x[0-9a-f]+)\s*,\s*(NULL|"[^"]*")\s*,\s*([A-Z0-9_]+)\s*\)/gims;

function parseHex(value: string, label: string): number {
  if (!HEX_PATTERN.test(value)) {
    throw new Error(`\`${label}\` could not be parsed into a hexadecimal number`);
  }

  return Number.parseInt(value.slice(2), 16);
}

function parseLiteralString(token: string): string | null {
  if (token === "NULL") {
    return null;
  }

  if (token.startsWith('"') && token.endsWith('"')) {
    return token.slice(1, -1);
  }

  throw new Error("`DOM_CODE` contains a non-string literal");
}

function stripComments(input: string): string {
  return input
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\/\/.*$/gm, "");
}

export function parseKeycodeList(input: string): ParsedKeyMap[] {
  const cleaned = stripComments(input);
  const keyMapsByVariant = new Map<string, ParsedKeyMap>();
  const declarationCount = cleaned.match(/USB_KEYMAP\s*\(/g)?.length ?? 0;

  let parsedCount = 0;
  for (const match of cleaned.matchAll(USB_KEYMAP_PATTERN)) {
    const [
      ,
      usbPageAndCodeLiteral,
      evdevLiteral,
      xkbLiteral,
      winLiteral,
      macLiteral,
      domCodeLiteral,
      variantIdent,
    ] = match;

    if (
      usbPageAndCodeLiteral === undefined ||
      evdevLiteral === undefined ||
      xkbLiteral === undefined ||
      winLiteral === undefined ||
      macLiteral === undefined ||
      domCodeLiteral === undefined ||
      variantIdent === undefined
    ) {
      throw new Error("`USB_KEYMAP` does not contain a full group of values");
    }

    parsedCount += 1;

    const usbPageAndCode = parseHex(usbPageAndCodeLiteral, "USB_CODE");
    const variant = toUpperCamelCase(variantIdent);

    if (!keyMapsByVariant.has(variant)) {
      keyMapsByVariant.set(variant, {
        usbPageCode: (usbPageAndCode >>> 16) & 0xffff,
        usbCode: usbPageAndCode & 0xffff,
        evdevCode: parseHex(evdevLiteral, "EVDEV_CODE"),
        xkbCode: parseHex(xkbLiteral, "XKB_CODE"),
        winCode: parseHex(winLiteral, "WIN_CODE"),
        macCode: parseHex(macLiteral, "MAC_CODE"),
        domCode: parseLiteralString(domCodeLiteral),
        variant,
      });
    }
  }

  if (parsedCount !== declarationCount) {
    throw new Error(
      `Parsed ${parsedCount} \`USB_KEYMAP\` entries out of ${declarationCount}; at least one declaration is malformed`,
    );
  }

  return [...keyMapsByVariant.values()];
}

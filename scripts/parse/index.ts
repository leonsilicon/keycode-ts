import type { ParsedKeyMap } from "../key_map.js";
import { parseKeycodeList } from "./parse_keycode_list.js";

const USB_KEYMAP_DECLARATION_IDENT = "USB_KEYMAP_DECLARATION";
const USB_KEYMAP_DECLARATION_END = "};";

export function parse(input: string): ParsedKeyMap[] {
  const declarationIndex = input.indexOf(USB_KEYMAP_DECLARATION_IDENT);
  if (declarationIndex === -1) {
    throw new Error(`Missing \`${USB_KEYMAP_DECLARATION_IDENT}\` ident`);
  }

  const listStartIndex = input.indexOf("{", declarationIndex);
  if (listStartIndex === -1) {
    throw new Error(`Missing \`${USB_KEYMAP_DECLARATION_IDENT}\` list`);
  }

  const listEndIndex = input.lastIndexOf(USB_KEYMAP_DECLARATION_END);
  if (listEndIndex === -1 || listEndIndex < listStartIndex) {
    throw new Error(
      `\`${USB_KEYMAP_DECLARATION_IDENT}\` is missing an ending \`${USB_KEYMAP_DECLARATION_END}\``,
    );
  }

  const keyMaps = parseKeycodeList(input.slice(listStartIndex + 1, listEndIndex));
  if (keyMaps.length === 0) {
    throw new Error(`\`${USB_KEYMAP_DECLARATION_IDENT}\` list is empty`);
  }

  return keyMaps;
}

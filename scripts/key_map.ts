export interface ParsedKeyMap {
  usbPageCode: number;
  usbCode: number;
  evdevCode: number;
  xkbCode: number;
  winCode: number;
  macCode: number;
  domCode: string | null;
  variant: string;
}

export const KEY_MODIFIER_FLAGS = {
  ControlLeft: 0b0000_0001,
  ShiftLeft: 0b0000_0010,
  AltLeft: 0b0000_0100,
  MetaLeft: 0b0000_1000,
  ControlRight: 0b0001_0000,
  ShiftRight: 0b0010_0000,
  AltRight: 0b0100_0000,
  MetaRight: 0b1000_0000,
} as const;

export type KeyModifierFlag =
  (typeof KEY_MODIFIER_FLAGS)[keyof typeof KEY_MODIFIER_FLAGS];

const MODIFIER_BY_ID: Readonly<Record<string, KeyModifierFlag>> = {
  ControlLeft: KEY_MODIFIER_FLAGS.ControlLeft,
  ShiftLeft: KEY_MODIFIER_FLAGS.ShiftLeft,
  AltLeft: KEY_MODIFIER_FLAGS.AltLeft,
  MetaLeft: KEY_MODIFIER_FLAGS.MetaLeft,
  ControlRight: KEY_MODIFIER_FLAGS.ControlRight,
  ShiftRight: KEY_MODIFIER_FLAGS.ShiftRight,
  AltRight: KEY_MODIFIER_FLAGS.AltRight,
  MetaRight: KEY_MODIFIER_FLAGS.MetaRight,
};

export function getModifierForId(id: string): KeyModifierFlag | null {
  return MODIFIER_BY_ID[id] ?? null;
}

export function toUpperCamelCase(value: string): string {
  return value
    .split("_")
    .filter(Boolean)
    .map((part) => {
      const lower = part.toLowerCase();
      return (lower[0]?.toUpperCase() ?? "") + lower.slice(1);
    })
    .join("");
}

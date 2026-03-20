import { KeyMappingCode, getKeyMap, getUsbCode, keyMaps } from "./src/index.js";

const sampleUsbLookup = getUsbCode(0x07, 0x04);
const sampleCodeLookup = getKeyMap({
  kind: "code",
  code: KeyMappingCode.KeyA,
});

console.log(
  JSON.stringify(
    {
      totalKeyMaps: Object.keys(keyMaps).length,
      sampleUsbLookup,
      sampleCodeLookup,
    },
    null,
    2,
  ),
);

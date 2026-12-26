import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_OUTFIT,
  OUTFITS,
  findOutfit,
  loadOutfit,
  saveOutfit,
} from "../src/outfits";

function memoryStore() {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => void values.set(key, value),
  };
}

test("outfits have unique ids and default to red plaid", () => {
  assert.equal(new Set(OUTFITS.map((o) => o.id)).size, OUTFITS.length);
  assert.equal(DEFAULT_OUTFIT.id, "red-plaid");
});
test("every outfit survives a save and reload", () => {
  for (const outfit of OUTFITS) {
    const store = memoryStore();
    saveOutfit(() => store, outfit);
    assert.equal(
      loadOutfit(() => store),
      outfit,
    );
  }
});
test("missing or retired outfit ids fall back to the default", () => {
  assert.equal(loadOutfit(memoryStore), DEFAULT_OUTFIT);
  assert.equal(findOutfit("retired-outfit"), DEFAULT_OUTFIT);
});
test("blocked storage never prevents loading or choosing gear", () => {
  const blocked = () => {
    throw new Error("Storage is blocked");
  };
  assert.equal(loadOutfit(blocked), DEFAULT_OUTFIT);
  assert.doesNotThrow(() => saveOutfit(blocked, OUTFITS[1]));
});

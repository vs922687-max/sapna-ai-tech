import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { EMPTY_STYLE_FIELDS, styleContent, removePlainBackground } from "./poster-styles";
const base = { heading: "NEW ARRIVAL", name: "T-shirts", price: "599", shop: "Punjab Fashion", phone: "9876543210", ribbon: "LIMITED STOCK", action: "Shop Now" };
describe("Editable sample-inspired posters", () => {
  it("takes all artwork text from entered values", () => {
    const fields = { ...EMPTY_STYLE_FIELDS, heading: "Fresh Drop", name: "Cotton Shirts", price: "799", shop: "Singh Store", phone: "8146896118", ribbon: "This Weekend", action: "Call Us" };
    const { removeBackground: _, ...expected } = fields;
    assert.deepEqual(styleContent(base, fields), expected);
  });
  it("keeps each poster type's details when optional overrides are empty", () => assert.deepEqual(styleContent(base, EMPTY_STYLE_FIELDS), base));
  it("removes only a connected plain background and preserves the contrasting subject", () => {
    const pixels = new Uint8ClampedArray(3 * 3 * 4).fill(255);
    pixels.set([20, 30, 40, 255], 4 * 4);
    removePlainBackground(pixels, 3, 3);
    assert.equal(pixels[3], 0); assert.equal(pixels[4 * 4 + 3], 255);
    assert.deepEqual(Array.from(pixels.slice(16, 19)), [20, 30, 40]);
  });
});

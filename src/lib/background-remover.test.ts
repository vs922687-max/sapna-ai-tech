import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { alphaForDistance, colorDistance, floodFillRemove, outputFilename } from "./background-remover";
describe("background remover helpers", () => {
  it("distance and alpha", () => {
    assert.equal(colorDistance([0,0,0],[0,0,0]), 0);
    assert.equal(alphaForDistance(0), 0);
    assert.equal(alphaForDistance(200), 255);
    assert.ok(alphaForDistance(59) > 0);
    assert.ok(alphaForDistance(59) < 255);
  });
  it("flood fill clears plain background, keeps subject", () => {
    // 3x3 white bg, red centre
    const data = new Uint8ClampedArray(3*3*4).fill(255);
    data.set([255,0,0,255], 4*4);
    const out = floodFillRemove(data, 3, 3);
    assert.equal(out[3], 0); // corner transparent
    assert.equal(out[4*4+3], 255); // centre opaque
  });
  it("filename", () => {
    assert.equal(outputFilename("my photo.jpg", "png"), "my-photo-no-background.png");
    assert.equal(outputFilename(".jpg", "jpg"), "image-no-background.jpg");
  });
});

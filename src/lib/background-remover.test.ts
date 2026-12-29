import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { alphaForDistance, cleanAlpha, colorDistance, refineAlpha, fitSize, floodFillRemove, outputFilename, pickModel } from "./background-remover";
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
  it("cleanAlpha kills halo, boosts unsure subject", () => {
    const out = cleanAlpha(new Uint8ClampedArray([10,20,30,5, 10,20,30,245, 10,20,30,100]));
    assert.equal(out[3], 0); assert.equal(out[7], 255);
    assert.ok(out[11] > 130); // pale phone cover becomes solid, not cut
  });
  it("refineAlpha fills enclosed holes, keeps border background", () => {
    // 5x5: opaque ring, weak centre (phone interior), weak corners (bg)
    const data = new Uint8ClampedArray(5*5*4);
    for (let i=0;i<25;i++) data[i*4+3]=255;
    data[12*4+3]=40; data[0*4+3]=5; data[24*4+3]=5;
    const out = refineAlpha(data, 5, 5);
    assert.equal(out[12*4+3], 255); // hole filled
    assert.ok(out[0*4+3] < 128); // border bg stays transparent-ish
  });
  it("pickModel: quality first, quint8 only save-data/low RAM", () => {
    assert.equal(pickModel({ mobile: true }), "isnet_fp16");
    assert.equal(pickModel({ mobile: false, deviceMemory: 8 }), "isnet_fp16");
    assert.equal(pickModel({ mobile: true, deviceMemory: 2 }), "isnet_quint8");
    assert.equal(pickModel({ mobile: false, saveData: true }), "isnet_quint8");
  });
  it("fitSize caps longest side", () => {
    assert.deepEqual(fitSize(4000, 3000, 1280), { width: 1280, height: 960 });
    assert.deepEqual(fitSize(800, 600, 1280), { width: 800, height: 600 });
  });
  it("filename", () => {
    assert.equal(outputFilename("my photo.jpg", "png"), "my-photo-no-background.png");
    assert.equal(outputFilename(".jpg", "jpg"), "image-no-background.jpg");
  });
});

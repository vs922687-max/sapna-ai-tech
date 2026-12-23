import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { MODERN_SIZES, MODERN_TEMPLATES, MODERN_THEMES, modernDimensions, posterFileName, wrapLines } from "./modern-posters";

describe("modern posters", () => {
  it("sizes cover post, status, story and A4", () => {
    assert.deepEqual(modernDimensions("post"), { width: 1080, height: 1080 });
    assert.deepEqual(modernDimensions("status"), { width: 1080, height: 1920 });
    assert.deepEqual(modernDimensions("story"), { width: 1080, height: 1920 });
    assert.deepEqual(modernDimensions("a4"), { width: 1240, height: 1754 });
    assert.equal(MODERN_SIZES.length, 4);
  });
  it("templates cover festival, offer, sale, birthday, quote, business", () => {
    assert.deepEqual(MODERN_TEMPLATES.map((t) => t.id), ["festival", "offer", "sale", "birthday", "quote", "business"]);
    for (const t of MODERN_TEMPLATES) { assert.ok(t.headline.length > 0); assert.ok(t.badge.length > 0); }
    assert.ok(MODERN_THEMES.length >= 6);
  });
  it("wrapLines wraps and truncates with ellipsis", () => {
    const measure = (s: string) => s.length * 10;
    assert.deepEqual(wrapLines(measure, "hello world again", 110), ["hello world", "again"]);
    assert.deepEqual(wrapLines(measure, "", 100), []);
    const lines = wrapLines(measure, "one two three four five six seven", 90, 2);
    assert.equal(lines.length, 2);
    assert.equal(lines[1].endsWith("…"), true);
  });
  it("posterFileName is slug-safe", () => {
    assert.equal(posterFileName("Punjab Sweet House!", "sale", "status", "png"), "punjab-sweet-house-sale-status.png");
    assert.equal(posterFileName("", "quote", "post", "jpg"), "poster-quote-post.jpg");
  });
});

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { SENTENCES, dailyIndex, filterSentences, progressCounts, speechScore, updateStreak } from "./english-practice";
describe("english practice", () => {
  it("at least 60 sentences, all categories, unique ids", () => {
    assert.ok(SENTENCES.length >= 60);
    assert.equal(new Set(SENTENCES.map((x) => x.id)).size, SENTENCES.length);
    for (const c of ["daily","job","travel","shopping","phone"]) assert.ok(filterSentences(c as never, "all").length >= 10);
    for (const x of SENTENCES) { assert.ok(x.en.length > 3); assert.ok(x.pa.length > 3); assert.ok(x.hi.length > 3); }
  });
  it("daily index stable and in range", () => {
    assert.equal(dailyIndex("2026-12-24", 10), dailyIndex("2026-12-24", 10));
    assert.ok(dailyIndex("2026-12-24", 10) < 10);
    assert.equal(dailyIndex("2026-12-24", 0), 0);
  });
  it("streak and counts", () => {
    let p = updateStreak({ marks: {}, lastDate: "", streak: 0 }, "2026-12-23");
    assert.equal(p.streak, 1);
    p = updateStreak(p, "2026-12-24"); assert.equal(p.streak, 2);
    p = updateStreak(p, "2026-12-24"); assert.equal(p.streak, 2);
    p = updateStreak(p, "2026-12-27"); assert.equal(p.streak, 1);
    assert.deepEqual(progressCounts({ a: "known", b: "learning", c: "known" }), { known: 2, learning: 1, total: SENTENCES.length });
  });
  it("speech score", () => {
    assert.equal(speechScore("I am fine, thank you.", "i am fine thank you"), 100);
    assert.equal(speechScore("I am fine", "hello"), 0);
  });
});

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { buildShortsPack, POSTING_TIPS, viralHooks } from "./shorts-helpers";

describe("shorts helpers", () => {
  it("hooks fill topic in every language", () => {
    for (const lang of ["hinglish", "punjabi", "hindi", "english"] as const) {
      const hooks = viralHooks("photo size", lang);
      assert.equal(hooks.length, 6);
      assert.ok(hooks.every((h) => h.includes("photo size") && !h.includes("{topic}")));
    }
    assert.ok(viralHooks("", "hinglish")[0].length > 0);
  });
  it("pack has 30s structure, caption, hashtags, pinned comment", () => {
    const pack = buildShortsPack("Sarkari form", "Ruko! Sarkari form se pehle ye dekho", "hinglish");
    for (const part of ["0-2s HOOK", "2-8s PROBLEM", "8-22s DEMO", "27-30s CTA"]) assert.ok(pack.script.includes(part), part);
    assert.ok(pack.caption.includes("Sarkari form"));
    assert.ok(pack.hashtags.includes("#shorts") && pack.hashtags.includes("#sarkariform"));
    assert.ok(pack.pinnedComment.includes("Sarkari form"));
    assert.ok(POSTING_TIPS.length >= 5);
  });
});

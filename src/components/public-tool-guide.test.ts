import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { PUBLIC_GUIDES } from "./public-tool-guide";

const REMINDER =
  "Reminder: AI and guide content can be incomplete or outdated. Always verify eligibility, deadlines, fees and documents on the official government portal before you apply or pay.";

describe("PUBLIC_GUIDES", () => {
  it("each guide is 250-350 words with steps and FAQs", () => {
    for (const [slug, guide] of Object.entries(PUBLIC_GUIDES)) {
      const text = [
        guide.title,
        guide.intro,
        "How to use",
        ...guide.steps,
        "Frequently asked questions",
        ...guide.faqs.flatMap((f) => [f.q, f.a]),
        REMINDER,
      ].join(" ");
      const words = text.split(/\s+/).filter(Boolean).length;
      assert.ok(words >= 250 && words <= 350, `${slug}: ${words} words`);
      assert.ok(guide.steps.length >= 3 && guide.steps.length <= 4, slug);
      assert.ok(guide.faqs.length >= 3 && guide.faqs.length <= 4, slug);
    }
  });
});

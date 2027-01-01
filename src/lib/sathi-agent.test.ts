import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { validateSathiMessages } from "./sathi-agent";

describe("validateSathiMessages", () => {
  it("accepts a follow-up after a long assistant reply", () => {
    const out = validateSathiMessages({
      messages: [
        { role: "user", content: "मुझे कौन-सी योजना मिल सकती है?" },
        { role: "assistant", content: "विस्तार से जवाब। ".repeat(300) },
        { role: "user", content: "और दस्तावेज़ कौन-से लगेंगे?" },
      ],
    });
    assert.ok(out);
    assert.equal(out[out.length - 1].content, "और दस्तावेज़ कौन-से लगेंगे?");
    assert.ok(out[1].content.length <= 2000);
  });

  it("drops the oldest turns instead of rejecting a long conversation", () => {
    const messages = [];
    for (let i = 0; i < 5; i++) {
      messages.push({ role: "user", content: `सवाल ${i} ` + "क".repeat(900) });
      messages.push({ role: "assistant", content: "जवाब ".repeat(400) });
    }
    messages.push({ role: "user", content: "आखिरी सवाल" });
    const out = validateSathiMessages({ messages });
    assert.ok(out);
    assert.equal(out[out.length - 1].content, "आखिरी सवाल");
    assert.ok(out.reduce((sum, m) => sum + m.content.length, 0) <= 6000);
  });

  it("still rejects an over-long visitor question and bad shapes", () => {
    assert.equal(
      validateSathiMessages({ messages: [{ role: "user", content: "क".repeat(1001) }] }),
      null,
    );
    assert.equal(validateSathiMessages(null), null);
    assert.equal(
      validateSathiMessages({ messages: [{ role: "assistant", content: "hi" }] }),
      null,
    );
  });
});

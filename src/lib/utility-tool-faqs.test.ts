import { describe, expect, test } from "bun:test";
import { UTILITY_TOOL_FAQS, UTILITY_FAQ_SLUGS } from "./utility-tool-faqs";
import { UTILITY_TOOLS } from "./utility-tools";

describe("utility tool FAQs", () => {
  test("all 79 catalog tools have FAQs and no extras", () => {
    expect(UTILITY_TOOLS.length).toBe(79);
    expect(UTILITY_FAQ_SLUGS.length).toBe(79);
    for (const tool of UTILITY_TOOLS) expect(UTILITY_TOOL_FAQS[tool.slug]).toBeDefined();
  });

  test("every tool has exactly 3 unique, substantial FAQs wired into the catalog", () => {
    const questions = new Set<string>();
    const answers = new Set<string>();
    for (const tool of UTILITY_TOOLS) {
      expect(tool.faqs).toBe(UTILITY_TOOL_FAQS[tool.slug]);
      expect(tool.faqs.length).toBe(3);
      for (const faq of tool.faqs) {
        expect(questions.has(faq.q)).toBe(false);
        expect(answers.has(faq.a)).toBe(false);
        questions.add(faq.q);
        answers.add(faq.a);
        expect(faq.a.split(/\s+/).length).toBeGreaterThanOrEqual(20);
        // No shared template boilerplate.
        expect(faq.q).not.toContain("Do you store my data?");
        expect(faq.q).not.toContain("Does it work on mobile?");
      }
    }
    expect(questions.size).toBe(237);
    expect(answers.size).toBe(237);
  });
});

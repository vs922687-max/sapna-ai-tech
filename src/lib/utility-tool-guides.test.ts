import { describe, expect, test } from "bun:test";
import { UTILITY_TOOL_GUIDES, UTILITY_GUIDE_SLUGS } from "./utility-tool-guides";
import { UTILITY_TOOLS } from "./utility-tools";

describe("utility tool guides", () => {
  test("every guide slug is a real utility tool", () => {
    const slugs = new Set(UTILITY_TOOLS.map((t) => t.slug));
    for (const slug of UTILITY_GUIDE_SLUGS) expect(slugs.has(slug)).toBe(true);
  });

  test("guides are unique and substantial", () => {
    const intros = new Set<string>();
    for (const guide of Object.values(UTILITY_TOOL_GUIDES)) {
      expect(intros.has(guide.intro)).toBe(false);
      intros.add(guide.intro);
      const words = [guide.intro, ...guide.steps, guide.example, ...guide.checks, guide.limits]
        .join(" ")
        .split(/\s+/).length;
      expect(words).toBeGreaterThan(150);
      expect(guide.steps.length).toBeGreaterThanOrEqual(4);
      expect(guide.checks.length).toBeGreaterThanOrEqual(3);
    }
  });

  test("all 79 catalog tools have guides", () => {
    for (const tool of UTILITY_TOOLS) expect(UTILITY_TOOL_GUIDES[tool.slug]).toBeDefined();
    expect(UTILITY_GUIDE_SLUGS.length).toBe(79);
    expect(UTILITY_TOOLS.length).toBe(79);
  });
});

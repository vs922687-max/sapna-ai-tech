import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { INDEXABLE_TOOL_SLUGS, isIndexableTool } from "./indexable-utility-tools";
import { TOOL_BY_SLUG, UTILITY_TOOLS } from "./utility-tools";
import { BLOG_POSTS, BLOG_REDIRECTS, blogBodyWordCount } from "./blog-posts";

describe("phased utility-tool indexing", () => {
  it("indexes exactly the first 10 high-demand tools, all real catalog slugs", () => {
    assert.equal(INDEXABLE_TOOL_SLUGS.length, 10);
    assert.equal(new Set(INDEXABLE_TOOL_SLUGS).size, 10);
    for (const slug of INDEXABLE_TOOL_SLUGS) assert.ok(TOOL_BY_SLUG[slug], slug);
    assert.equal(UTILITY_TOOLS.filter((t) => isIndexableTool(t.slug)).length, 10);
    assert.equal(isIndexableTool("md5-generator"), false);
  });
});

describe("duplicate blog cleanup", () => {
  it("removed thin duplicates redirect to existing long guides", () => {
    const slugs = new Set(BLOG_POSTS.map((p) => p.slug));
    assert.equal(Object.keys(BLOG_REDIRECTS).length, 10);
    for (const [from, to] of Object.entries(BLOG_REDIRECTS)) {
      assert.equal(slugs.has(from), false, from);
      assert.equal(slugs.has(to), true, to);
    }
    // No thin post remains in the catalog at all.
    assert.ok(BLOG_POSTS.every((p) => blogBodyWordCount(p.body) >= 400));
  });
});

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { BLOG_POSTS } from "./blog-posts";
import { LATEST_ARTICLES } from "./latest-articles";

describe("LATEST_ARTICLES homepage snapshot", () => {
  it("matches the 3 newest blog posts", () => {
    const newest = [...BLOG_POSTS]
      .sort((a, b) => (a.date < b.date ? 1 : -1))
      .slice(0, 3)
      .map(({ slug, title, description, category }) => ({ slug, title, description, category }));
    assert.deepEqual([...LATEST_ARTICLES], newest);
  });
});

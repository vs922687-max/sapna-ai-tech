import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  BLOG_INDEX_MIN_WORDS,
  BLOG_POSTS,
  blogBodyWordCount,
  isIndexableBlogPost,
} from "./blog-posts";

const words = (n: number) => Array.from({ length: n }, () => "word").join(" ");

describe("blog indexability (thin-content guard)", () => {
  it("counts body words, ignoring surrounding whitespace", () => {
    assert.equal(blogBodyWordCount(""), 0);
    assert.equal(blogBodyWordCount("  \n\n "), 0);
    assert.equal(blogBodyWordCount("  one two\n\nthree  "), 3);
  });

  it("marks posts under the threshold as not indexable", () => {
    assert.equal(isIndexableBlogPost({ body: words(BLOG_INDEX_MIN_WORDS - 1) }), false);
    assert.equal(isIndexableBlogPost({ body: words(BLOG_INDEX_MIN_WORDS) }), true);
    assert.equal(isIndexableBlogPost({ body: words(BLOG_INDEX_MIN_WORDS + 1) }), true);
  });

  it("keeps every short catalog post out of the indexable set", () => {
    for (const post of BLOG_POSTS) {
      assert.equal(
        isIndexableBlogPost(post),
        blogBodyWordCount(post.body) >= BLOG_INDEX_MIN_WORDS,
        post.slug,
      );
    }
    // The catalog currently has both substantial and short posts; the guard
    // must actually exclude the short ones from sitemap/indexing.
    assert.ok(BLOG_POSTS.some((p) => !isIndexableBlogPost(p)));
    assert.ok(BLOG_POSTS.some((p) => isIndexableBlogPost(p)));
  });
});

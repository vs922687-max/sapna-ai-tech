import { it } from "node:test";
import assert from "node:assert/strict";
import { minifyCode } from "./code-minify";

it("JS minification preserves https URLs and comment-like string content", async () => {
  const code = await minifyCode('function sample() { const url = "https://example.com"; const note = "/* keep */"; // remove\nreturn [url, note]; }', "JS");
  assert.deepEqual(new Function(`${code}; return sample();`)(), ["https://example.com", "/* keep */"]);
  assert.ok(!code.includes("remove"));
});

it("JS minification preserves regex, templates and automatic semicolon insertion", async () => {
  const source = 'function sample() { const pattern = /https?:\\/\\//; const text = `https://example.com`; function value() { return\ntext; } return [pattern.test(text), value()]; }';
  const code = await minifyCode(source, "JS");
  assert.deepEqual(new Function(`${code}; return sample();`)(), [true, undefined]);
});

it("invalid JS reports an error instead of producing damaged output", async () => {
  await assert.rejects(minifyCode('const broken = "', "JS"));
});

it("CSS minification preserves URLs and comment-like content strings", async () => {
  const code = await minifyCode('.a { background: url("https://example.com/a.png"); content: "/* keep */"; } /* remove */', "CSS");
  assert.ok(code.includes("https://example.com/a.png"));
  assert.ok(code.includes("/* keep */"));
  assert.ok(!code.includes("remove"));
});
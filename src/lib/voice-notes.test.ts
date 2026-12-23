import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { addPunctuation, appendTranscript, noteFilename, noteTitle, parseNotes, upsertNote, wordCount } from "./voice-notes";
describe("voice notes", () => {
  it("word count and append", () => {
    assert.equal(wordCount("  hello   world "), 2);
    assert.equal(wordCount(""), 0);
    assert.equal(appendTranscript("Hello", "world"), "Hello world");
    assert.equal(appendTranscript("", "Hi"), "Hi");
    assert.equal(appendTranscript("Line\n", "next"), "Line\nnext");
  });
  it("punctuation", () => {
    assert.equal(addPunctuation("hello", "."), "hello. ");
    assert.equal(addPunctuation("hello,", "?"), "hello? ");
    assert.equal(addPunctuation("hello ", "\n"), "hello\n");
  });
  it("title, parse, upsert, filename", () => {
    assert.equal(noteTitle("Shopping list\nmilk"), "Shopping list");
    assert.equal(noteTitle(""), "Untitled note");
    assert.deepEqual(parseNotes("bad json"), []);
    assert.deepEqual(parseNotes(null), []);
    const a = { id: "1", title: "A", text: "x", createdAt: "2026-01-01", updatedAt: "2026-01-01" };
    const b = { ...a, text: "y", updatedAt: "2026-01-02" };
    assert.equal(upsertNote([a], b).length, 1);
    assert.equal(upsertNote([a], b)[0].text, "y");
    assert.equal(noteFilename("My Note!"), "my-note.txt");
  });
});

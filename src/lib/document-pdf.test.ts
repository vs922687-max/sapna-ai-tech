import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  allocateBudgets,
  assessBudget,
  buildPdf,
  estimatePdfOverhead,
  fitOnA4,
  formatBytes,
  pdfFilename,
} from "./document-pdf";

const fakeJpeg = (size: number) => {
  const bytes = new Uint8Array(size).fill(0xab);
  bytes[0] = 0xff;
  bytes[1] = 0xd8;
  bytes[size - 2] = 0xff;
  bytes[size - 1] = 0xd9;
  return bytes;
};
const decode = (bytes: Uint8Array) => new TextDecoder("latin1").decode(bytes);

describe("allocateBudgets", () => {
  it("budgets sum to total minus overhead", () => {
    const { budgets, availableBytes } = allocateBudgets(200 * 1024, [1, 1, 1]);
    assert.equal(budgets.length, 3);
    assert.equal(budgets.reduce((a, b) => a + b, 0), availableBytes);
    assert.equal(availableBytes, 200 * 1024 - estimatePdfOverhead(3));
  });

  it("heavier pages get more budget", () => {
    const { budgets } = allocateBudgets(500 * 1024, [3, 1]);
    assert.ok(budgets[0] > budgets[1] * 2.5);
  });

  it("empty and tiny targets stay safe", () => {
    assert.deepEqual(allocateBudgets(100 * 1024, []).budgets, []);
    const { budgets } = allocateBudgets(1024, [1, 1]);
    assert.ok(budgets.every((b) => b >= 0));
  });
});

describe("assessBudget", () => {
  it("readability thresholds", () => {
    assert.equal(assessBudget(80 * 1024), "ok");
    assert.equal(assessBudget(45 * 1024), "tight");
    assert.equal(assessBudget(20 * 1024), "too-small");
  });
});

describe("buildPdf", () => {
  it("two-page PDF has header, page count, xref and EOF", () => {
    const pdf = buildPdf([
      { jpeg: fakeJpeg(5000), width: 1200, height: 1600 },
      { jpeg: fakeJpeg(3000), width: 1600, height: 1200 },
    ]);
    const text = decode(pdf);
    assert.ok(text.startsWith("%PDF-1.4"));
    assert.ok(text.includes("/Count 2"));
    assert.ok(text.includes("/Filter /DCTDecode"));
    assert.ok(text.includes("startxref"));
    assert.ok(text.trimEnd().endsWith("%%EOF"));
    // Size is images + small overhead, never bloated.
    assert.ok(pdf.length > 8000);
    assert.ok(pdf.length < 8000 + estimatePdfOverhead(2));
  });

  it("xref offsets point at real objects", () => {
    const pdf = buildPdf([{ jpeg: fakeJpeg(2000), width: 800, height: 1000 }]);
    const text = decode(pdf);
    const xrefStart = Number(text.match(/startxref\n(\d+)/)?.[1]);
    assert.equal(text.slice(xrefStart, xrefStart + 4), "xref");
    const firstOffset = Number(text.slice(xrefStart).match(/\n(\d{10}) 00000 n/)?.[1]);
    assert.equal(text.slice(firstOffset, firstOffset + 7), "1 0 obj");
  });

  it("rejects zero pages", () => {
    assert.throws(() => buildPdf([]));
  });
});

describe("helpers", () => {
  it("fitOnA4 keeps aspect and stays inside margins", () => {
    const fit = fitOnA4(1200, 1600);
    assert.ok(Math.abs(fit.width / fit.height - 1200 / 1600) < 0.00001);
    assert.ok(fit.x >= 36);
    assert.ok(fit.y >= 36);
  });

  it("formatBytes and filename", () => {
    assert.equal(formatBytes(150 * 1024), "150 KB");
    assert.equal(formatBytes(2 * 1024 * 1024), "2.00 MB");
    assert.equal(pdfFilename(new Date(2026, 11, 23)), "government-documents-2026-12-23.pdf");
  });
});

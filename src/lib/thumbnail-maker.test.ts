import { describe, expect, test } from "bun:test";
import {
  THUMB_SIZES,
  THUMB_TEMPLATES,
  TEMPLATE_CATEGORIES,
  templatesForCategory,
  fitFontSize,
  downloadName,
} from "./thumbnail-maker";

describe("thumbnail sizes", () => {
  test("exact platform sizes", () => {
    expect(THUMB_SIZES.map((s) => [s.w, s.h])).toEqual([
      [1280, 720],
      [1080, 1920],
      [1200, 630],
    ]);
  });
  test("download names carry exact size", () => {
    expect(downloadName(THUMB_SIZES[0], "png")).toBe("thumbnail-youtube-1280x720.png");
    expect(downloadName(THUMB_SIZES[1], "jpg")).toBe("thumbnail-reel-1080x1920.jpg");
  });
});

describe("templates", () => {
  test("at least 24 ready templates", () => {
    expect(THUMB_TEMPLATES.length).toBeGreaterThanOrEqual(24);
  });
  test("unique ids", () => {
    expect(new Set(THUMB_TEMPLATES.map((t) => t.id)).size).toBe(THUMB_TEMPLATES.length);
  });
  test("every category has templates and filter works", () => {
    for (const cat of TEMPLATE_CATEGORIES) {
      if (cat === "Sab") continue;
      expect(templatesForCategory(cat).length).toBeGreaterThanOrEqual(2);
      expect(templatesForCategory(cat).every((t) => t.category === cat)).toBe(true);
    }
    expect(templatesForCategory("Sab").length).toBe(THUMB_TEMPLATES.length);
  });
  test("template text stays on-canvas with sane sizes", () => {
    for (const tpl of THUMB_TEMPLATES) {
      expect(tpl.texts.length).toBeGreaterThanOrEqual(2);
      for (const s of tpl.texts) {
        expect(s.x).toBeGreaterThan(0);
        expect(s.x).toBeLessThan(1);
        expect(s.y).toBeGreaterThan(0);
        expect(s.y).toBeLessThan(1);
        expect(s.size).toBeGreaterThan(0.08);
        expect(s.size).toBeLessThan(0.35);
        expect(s.text.trim().length).toBeGreaterThan(0);
      }
    }
  });
});

describe("fitFontSize", () => {
  const measure = (line: string, px: number) => line.length * px * 0.6;
  test("keeps size when text fits", () => {
    expect(fitFontSize(["HI"], 100, 1000, measure)).toBe(100);
  });
  test("shrinks long text to fit width", () => {
    const px = fitFontSize(["BAHUT LAMBA TEXT YAHAN HAI"], 200, 600, measure);
    expect(measure("BAHUT LAMBA TEXT YAHAN HAI", px)).toBeLessThanOrEqual(600);
    expect(px).toBeLessThan(200);
  });
  test("never goes below readable floor", () => {
    expect(fitFontSize(["X".repeat(200)], 200, 100, measure)).toBeGreaterThanOrEqual(10);
  });
});

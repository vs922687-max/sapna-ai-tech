import { describe, expect, test } from "bun:test";
import {
  BANNER_SIZES,
  BANNER_TEMPLATES,
  BANNER_CATEGORIES,
  bannerTemplatesForCategory,
  bannerDownloadName,
  safeAreaRect,
} from "./banner-maker";

describe("banner sizes", () => {
  test("exact platform sizes", () => {
    expect(BANNER_SIZES.map((s) => [s.w, s.h])).toEqual([
      [2560, 1440],
      [1640, 924],
      [1500, 500],
    ]);
  });
  test("download names carry exact size", () => {
    expect(bannerDownloadName(BANNER_SIZES[0], "png")).toBe("banner-youtube-banner-2560x1440.png");
    expect(bannerDownloadName(BANNER_SIZES[1], "jpg")).toBe("banner-facebook-cover-1640x924.jpg");
    expect(bannerDownloadName(BANNER_SIZES[2], "png")).toBe("banner-x-header-1500x500.png");
  });
});

describe("youtube safe area", () => {
  test("centre 1235x338 of 2560x1440", () => {
    const rect = safeAreaRect(BANNER_SIZES[0])!;
    expect(rect.w * 2560).toBeCloseTo(1235);
    expect(rect.h * 1440).toBeCloseTo(338);
    expect(rect.x).toBeCloseTo((1 - rect.w) / 2);
    expect(rect.y).toBeCloseTo((1 - rect.h) / 2);
  });
  test("no safe area guide for facebook/x sizes", () => {
    expect(safeAreaRect(BANNER_SIZES[1])).toBeNull();
    expect(safeAreaRect(BANNER_SIZES[2])).toBeNull();
  });
});

describe("banner templates", () => {
  test("at least 20 ready templates", () => {
    expect(BANNER_TEMPLATES.length).toBeGreaterThanOrEqual(20);
  });
  test("unique ids", () => {
    expect(new Set(BANNER_TEMPLATES.map((t) => t.id)).size).toBe(BANNER_TEMPLATES.length);
  });
  test("every category has templates and filter works", () => {
    for (const cat of BANNER_CATEGORIES) {
      if (cat === "Sab") continue;
      expect(bannerTemplatesForCategory(cat).length).toBeGreaterThanOrEqual(2);
      expect(bannerTemplatesForCategory(cat).every((t) => t.category === cat)).toBe(true);
    }
    expect(bannerTemplatesForCategory("Sab").length).toBe(BANNER_TEMPLATES.length);
  });
  test("three text lines, all inside the youtube safe area", () => {
    const rect = safeAreaRect(BANNER_SIZES[0])!;
    for (const tpl of BANNER_TEMPLATES) {
      expect(tpl.texts.length).toBe(3);
      for (const s of tpl.texts) {
        expect(s.x).toBeGreaterThan(rect.x);
        expect(s.x).toBeLessThan(rect.x + rect.w);
        // text centre plus half its height stays inside the safe band
        expect(s.y - s.size / 2).toBeGreaterThanOrEqual(rect.y - 0.01);
        expect(s.y + s.size / 2).toBeLessThanOrEqual(rect.y + rect.h + 0.01);
        expect(s.text.trim().length).toBeGreaterThan(0);
      }
      // channel name is the biggest line
      expect(tpl.texts[0].size).toBeGreaterThan(tpl.texts[1].size);
      expect(tpl.texts[1].size).toBeGreaterThan(tpl.texts[2].size);
    }
  });
});

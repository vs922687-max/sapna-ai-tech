import { describe, expect, test } from "bun:test";
import { drawSafeAreaGuide } from "./banner-maker";
import { designFromTemplate, drawDesign } from "./thumbnail-maker";
import { BANNER_TEMPLATES } from "@/lib/banner-maker";

function mockCtx() {
  const calls: string[] = [];
  const texts: string[] = [];
  const ctx = {
    fillStyle: "",
    strokeStyle: "",
    lineWidth: 1,
    lineJoin: "",
    font: "",
    textAlign: "",
    textBaseline: "",
    globalAlpha: 1,
    shadowColor: "",
    shadowBlur: 0,
    shadowOffsetY: 0,
    createLinearGradient: () => ({ addColorStop: () => calls.push("gradient") }),
    fillRect: () => calls.push("fillRect"),
    save: () => {},
    restore: () => {},
    beginPath: () => {},
    closePath: () => {},
    arc: () => calls.push("arc"),
    moveTo: () => {},
    lineTo: () => {},
    fill: () => calls.push("fill"),
    stroke: () => calls.push("stroke"),
    translate: () => {},
    rotate: () => {},
    setLineDash: () => calls.push("dash"),
    strokeRect: () => calls.push("strokeRect"),
    drawImage: () => calls.push("drawImage"),
    measureText: (s: string) => ({ width: s.length * 40 }),
    fillText: (s: string) => texts.push(s),
    strokeText: () => calls.push("strokeText"),
  };
  return { ctx: ctx as unknown as CanvasRenderingContext2D, calls, texts };
}

describe("banner drawDesign", () => {
  test("every template draws its three lines at youtube banner size", () => {
    for (const tpl of BANNER_TEMPLATES) {
      const { ctx, texts } = mockCtx();
      const boxes = drawDesign(ctx, 2560, 1440, designFromTemplate(tpl, null), null);
      for (const spec of tpl.texts) expect(texts).toContain(spec.text);
      expect(boxes.size).toBeGreaterThanOrEqual(3);
    }
  });

  test("facebook and x sizes draw without error", () => {
    for (const [w, h] of [
      [1640, 924],
      [1500, 500],
    ]) {
      const { ctx, texts } = mockCtx();
      drawDesign(ctx, w, h, designFromTemplate(BANNER_TEMPLATES[0], null), null);
      expect(texts.length).toBeGreaterThanOrEqual(3);
    }
  });

  test("photo layer is drawn and gets a hit box", () => {
    const { ctx, calls } = mockCtx();
    const img = { width: 800, height: 1000 } as HTMLImageElement;
    const design = designFromTemplate(BANNER_TEMPLATES[0], { img, x: 0.74, y: 0.5, wFrac: 0.34 });
    const boxes = drawDesign(ctx, 2560, 1440, design, null);
    expect(calls).toContain("drawImage");
    expect(boxes.get("photo")?.w).toBeCloseTo(0.34);
  });

  test("export has no selection outline and no safe-area guide", () => {
    const design = designFromTemplate(BANNER_TEMPLATES[0], null);
    const exported = mockCtx();
    drawDesign(exported.ctx, 2560, 1440, design, null);
    expect(exported.calls).not.toContain("strokeRect");
    expect(exported.texts.join(" ")).not.toContain("This centre area stays visible on phones");
  });
});

describe("drawSafeAreaGuide", () => {
  test("shades outside and dashes the safe border with a label", () => {
    const { ctx, calls, texts } = mockCtx();
    drawSafeAreaGuide(ctx, 2560, 1440);
    expect(calls.filter((c) => c === "fillRect").length).toBe(4);
    expect(calls).toContain("strokeRect");
    expect(calls).toContain("dash");
    expect(texts.join(" ")).toContain("This centre area stays visible on phones");
  });
});

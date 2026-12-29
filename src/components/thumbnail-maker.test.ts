import { describe, expect, test } from "bun:test";
import { designFromTemplate, drawDesign } from "./thumbnail-maker";
import { THUMB_TEMPLATES } from "@/lib/thumbnail-maker";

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

describe("drawDesign", () => {
  test("every template draws its texts at YouTube size without error", () => {
    for (const tpl of THUMB_TEMPLATES) {
      const { ctx, texts } = mockCtx();
      const boxes = drawDesign(ctx, 1280, 720, designFromTemplate(tpl, null), null);
      for (const spec of tpl.texts) expect(texts).toContain(spec.text);
      expect(boxes.size).toBeGreaterThanOrEqual(tpl.texts.length);
    }
  });

  test("photo layer is drawn and gets a hit box", () => {
    const { ctx, calls } = mockCtx();
    const img = { width: 800, height: 1000 } as HTMLImageElement;
    const design = designFromTemplate(THUMB_TEMPLATES[0], { img, x: 0.7, y: 0.5, wFrac: 0.5 });
    const boxes = drawDesign(ctx, 1280, 720, design, null);
    expect(calls).toContain("drawImage");
    expect(boxes.get("photo")?.w).toBeCloseTo(0.5);
  });

  test("selection outline drawn only in preview, never on export", () => {
    const design = designFromTemplate(THUMB_TEMPLATES[0], null);
    const sel = { type: "text" as const, id: design.texts[0].id };
    const preview = mockCtx();
    drawDesign(preview.ctx, 1280, 720, design, sel);
    expect(preview.calls).toContain("strokeRect");
    const exported = mockCtx();
    drawDesign(exported.ctx, 1280, 720, design, null);
    expect(exported.calls).not.toContain("strokeRect");
  });

  test("reel size draws without error", () => {
    const { ctx, texts } = mockCtx();
    drawDesign(ctx, 1080, 1920, designFromTemplate(THUMB_TEMPLATES[3], null), null);
    expect(texts.length).toBeGreaterThanOrEqual(2);
  });
});

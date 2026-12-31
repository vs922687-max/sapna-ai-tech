import { useCallback, useEffect, useRef, useState } from "react";
import { Download, ImagePlus, Plus, Trash2, Type, Shapes, RotateCcw, Maximize } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  THUMB_SIZES,
  THUMB_TEMPLATES,
  TEMPLATE_CATEGORIES,
  templatesForCategory,
  fitFontSize,
  clamp,
  downloadName,
  type StickerKind,
  type ThumbTemplate,
} from "@/lib/thumbnail-maker";

const FONT_OPTIONS = [
  { id: "Anton", label: "Anton (extra bold)" },
  { id: "Bebas Neue", label: "Bebas (tall)" },
  { id: "Oswald", label: "Oswald (clean)" },
  { id: "Hind", label: "Hind (Hindi/Punjabi)" },
];
const fontStack = (font: string) =>
  `'${font}', 'Hind', 'Noto Sans Devanagari', 'Noto Sans Gurmukhi', system-ui, sans-serif`;

const EMOJIS = ["🔥", "😱", "👀", "💰", "⭐", "❤️", "👍", "🎮", "😂", "🚨"];

interface TextLayer {
  id: string;
  text: string;
  x: number;
  y: number;
  size: number; // fraction of canvas height
  color: string;
  outline: string;
  outlineOn: boolean;
  shadow: boolean;
  bold: boolean;
  font: string;
}
interface Sticker {
  id: string;
  kind: StickerKind;
  emoji: string;
  x: number;
  y: number;
  size: number; // fraction of canvas height
  color: string;
}
interface PhotoState {
  img: HTMLImageElement;
  x: number;
  y: number;
  wFrac: number; // photo width as fraction of canvas width
}

type Selection = { type: "text" | "sticker" | "photo"; id: string } | null;

const uid = () => Math.random().toString(36).slice(2, 9);

interface Design {
  bg1: string;
  bg2: string;
  gradient: boolean;
  accent: ThumbTemplate["accent"];
  accentColor: string;
  darkness: number;
  texts: TextLayer[];
  stickers: Sticker[];
  photo: PhotoState | null;
}

export function designFromTemplate(tpl: ThumbTemplate, keepPhoto: PhotoState | null): Design {
  return {
    bg1: tpl.bg1,
    bg2: tpl.bg2,
    gradient: true,
    accent: tpl.accent,
    accentColor: tpl.accentColor,
    darkness: 0,
    texts: tpl.texts.map((s) => ({
      id: uid(),
      text: s.text,
      x: s.x,
      y: s.y,
      size: s.size,
      color: s.color,
      outline: "#000000",
      outlineOn: true,
      shadow: true,
      bold: true,
      font: "Anton",
    })),
    stickers: tpl.sticker
      ? [
          {
            id: uid(),
            kind: tpl.sticker.kind,
            emoji: tpl.sticker.emoji ?? "🔥",
            x: tpl.sticker.x,
            y: tpl.sticker.y,
            size: tpl.sticker.size,
            color: tpl.sticker.color,
          },
        ]
      : [],
    photo: keepPhoto,
  };
}

/** Draw the whole design. Returns text bounding boxes (fractions) for hit-testing. */
export function drawDesign(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  d: Design,
  selection: Selection,
): Map<string, { x: number; y: number; w: number; h: number }> {
  const boxes = new Map<string, { x: number; y: number; w: number; h: number }>();
  if (d.gradient) {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, d.bg1);
    g.addColorStop(1, d.bg2);
    ctx.fillStyle = g;
  } else {
    ctx.fillStyle = d.bg1;
  }
  ctx.fillRect(0, 0, w, h);

  // Decorative accent shape
  ctx.save();
  ctx.globalAlpha = 0.28;
  ctx.fillStyle = d.accentColor;
  if (d.accent === "circle") {
    ctx.beginPath();
    ctx.arc(w * 0.86, h * 0.42, h * 0.52, 0, Math.PI * 2);
    ctx.fill();
  } else if (d.accent === "slash") {
    ctx.beginPath();
    ctx.moveTo(w * 0.62, h);
    ctx.lineTo(w * 0.86, 0);
    ctx.lineTo(w, 0);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
  } else if (d.accent === "band") {
    ctx.fillRect(0, h * 0.78, w, h * 0.22);
  } else if (d.accent === "burst") {
    ctx.translate(w * 0.85, h * 0.3);
    for (let i = 0; i < 12; i++) {
      ctx.rotate(Math.PI / 6);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(h * 0.55, -h * 0.07);
      ctx.lineTo(h * 0.55, h * 0.07);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();

  // Photo layer
  if (d.photo) {
    const pw = d.photo.wFrac * w;
    const ph = pw * (d.photo.img.height / d.photo.img.width);
    const px = d.photo.x * w - pw / 2;
    const py = d.photo.y * h - ph / 2;
    ctx.drawImage(d.photo.img, px, py, pw, ph);
    boxes.set("photo", { x: px / w, y: py / h, w: pw / w, h: ph / h });
  }

  if (d.darkness > 0) {
    ctx.fillStyle = `rgba(0,0,0,${d.darkness})`;
    ctx.fillRect(0, 0, w, h);
  }

  // Stickers
  for (const s of d.stickers) {
    const px = s.x * w;
    const py = s.y * h;
    const r = (s.size * h) / 2;
    ctx.save();
    if (s.kind === "emoji") {
      ctx.font = `${s.size * h}px system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(s.emoji, px, py);
    } else if (s.kind === "circle") {
      ctx.strokeStyle = s.color;
      ctx.lineWidth = Math.max(4, h * 0.018);
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.stroke();
    } else if (s.kind === "star") {
      ctx.fillStyle = s.color;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? r : r * 0.45;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const vx = px + Math.cos(a) * rad;
        const vy = py + Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(vx, vy);
        else ctx.lineTo(vx, vy);
      }
      ctx.closePath();
      ctx.fill();
    } else {
      // arrow pointing right-down, classic thumbnail style
      ctx.fillStyle = s.color;
      ctx.strokeStyle = "#000000";
      ctx.lineWidth = Math.max(3, h * 0.01);
      ctx.translate(px, py);
      ctx.rotate(Math.PI / 5);
      const L = s.size * h;
      ctx.beginPath();
      ctx.moveTo(-L / 2, -L * 0.14);
      ctx.lineTo(L * 0.12, -L * 0.14);
      ctx.lineTo(L * 0.12, -L * 0.34);
      ctx.lineTo(L / 2, 0);
      ctx.lineTo(L * 0.12, L * 0.34);
      ctx.lineTo(L * 0.12, L * 0.14);
      ctx.lineTo(-L / 2, L * 0.14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
    boxes.set(s.id, { x: (px - r) / w, y: (py - r) / h, w: (r * 2) / w, h: (r * 2) / h });
  }

  // Text layers
  for (const layer of d.texts) {
    const lines = layer.text.split("\n").filter((line) => line.length > 0);
    if (lines.length === 0) continue;
    const weight = layer.bold ? 900 : 600;
    const wanted = layer.size * h;
    const measure = (line: string, px: number) => {
      ctx.font = `${weight} ${px}px ${fontStack(layer.font)}`;
      return ctx.measureText(line).width;
    };
    const px = fitFontSize(lines, wanted, w * 0.94, measure);
    ctx.font = `${weight} ${px}px ${fontStack(layer.font)}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    const lineH = px * 1.08;
    const totalH = lineH * lines.length;
    const cx = layer.x * w;
    const startY = layer.y * h - totalH / 2 + lineH / 2;
    let widest = 0;
    lines.forEach((line, i) => {
      const y = startY + i * lineH;
      widest = Math.max(widest, ctx.measureText(line).width);
      ctx.save();
      if (layer.shadow) {
        ctx.shadowColor = "rgba(0,0,0,0.65)";
        ctx.shadowBlur = px * 0.12;
        ctx.shadowOffsetY = px * 0.05;
      }
      if (layer.outlineOn) {
        ctx.strokeStyle = layer.outline;
        ctx.lineWidth = Math.max(3, px * 0.16);
        ctx.strokeText(line, cx, y);
      }
      ctx.fillStyle = layer.color;
      ctx.fillText(line, cx, y);
      ctx.restore();
    });
    boxes.set(layer.id, {
      x: (cx - widest / 2) / w,
      y: (layer.y * h - totalH / 2) / h,
      w: widest / w,
      h: totalH / h,
    });
  }

  // Selection outline (preview only — export passes selection=null)
  if (selection) {
    const key = selection.type === "photo" ? "photo" : selection.id;
    const box = boxes.get(key);
    if (box) {
      ctx.save();
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = Math.max(2, h * 0.006);
      ctx.setLineDash([h * 0.02, h * 0.014]);
      const pad = h * 0.015;
      ctx.strokeRect(box.x * w - pad, box.y * h - pad, box.w * w + pad * 2, box.h * h + pad * 2);
      ctx.restore();
    }
  }
  return boxes;
}

function TemplatePreview({ tpl, w, h }: { tpl: ThumbTemplate; w: number; h: number }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const scale = 360 / w;
    canvas.width = 360;
    canvas.height = Math.round(h * scale);
    drawDesign(ctx, canvas.width, canvas.height, designFromTemplate(tpl, null), null);
  }, [tpl, w, h]);
  return <canvas ref={ref} className="block h-auto w-full" aria-hidden="true" />;
}

export function ThumbnailMaker() {
  const [sizeIdx, setSizeIdx] = useState(0);
  const size = THUMB_SIZES[sizeIdx];
  const [category, setCategory] = useState<string>("Sab");
  const [design, setDesign] = useState<Design>(() => designFromTemplate(THUMB_TEMPLATES[0], null));
  const [activeTemplate, setActiveTemplate] = useState(THUMB_TEMPLATES[0].id);
  const [selection, setSelection] = useState<Selection>(null);
  const [fontsReady, setFontsReady] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const editorRef = useRef<HTMLDivElement | null>(null);
  const boxesRef = useRef(new Map<string, { x: number; y: number; w: number; h: number }>());
  const dragRef = useRef<{ sel: NonNullable<Selection>; dx: number; dy: number } | null>(null);

  useEffect(() => {
    let alive = true;
    document.fonts?.ready.then(() => {
      if (alive) setFontsReady((n) => n + 1);
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    canvas.width = size.w;
    canvas.height = size.h;
    boxesRef.current = drawDesign(ctx, size.w, size.h, design, selection);
  }, [design, size, selection, fontsReady]);

  const applyTemplate = (tpl: ThumbTemplate) => {
    setDesign((prev) => designFromTemplate(tpl, prev.photo));
    setActiveTemplate(tpl.id);
    setSelection(null);
    editorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    toast.success(`"${tpl.name}" template applied — now change the text and photo`);
  };

  const patch = useCallback((updates: Partial<Design>) => {
    setDesign((prev) => ({ ...prev, ...updates }));
  }, []);

  const patchText = (id: string, updates: Partial<TextLayer>) =>
    setDesign((prev) => ({
      ...prev,
      texts: prev.texts.map((l) => (l.id === id ? { ...l, ...updates } : l)),
    }));
  const patchSticker = (id: string, updates: Partial<Sticker>) =>
    setDesign((prev) => ({
      ...prev,
      stickers: prev.stickers.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    }));

  const onPhoto = (file?: File | null) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file (JPG/PNG).");
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      setDesign((prev) => ({ ...prev, photo: { img, x: 0.72, y: 0.52, wFrac: 0.52 } }));
      setSelection({ type: "photo", id: "photo" });
      toast.success("Photo added — drag it with your finger or mouse to move it");
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      toast.error("The photo could not be loaded. Please try another one.");
    };
    img.src = url;
  };

  const photoFullScreen = () => {
    if (!design.photo) return;
    const { img } = design.photo;
    const coverW = Math.max(1, (size.h / size.w) * (img.width / img.height));
    patch({
      photo: { img, x: 0.5, y: 0.5, wFrac: coverW },
      darkness: Math.max(design.darkness, 0.3),
    });
  };

  const addText = () => {
    if (design.texts.length >= 3) {
      toast.error("Maximum 3 text lines — less text looks better on a thumbnail.");
      return;
    }
    const layer: TextLayer = {
      id: uid(),
      text: "NEW TEXT",
      x: 0.5,
      y: 0.5,
      size: 0.16,
      color: "#ffffff",
      outline: "#000000",
      outlineOn: true,
      shadow: true,
      bold: true,
      font: "Anton",
    };
    patch({ texts: [...design.texts, layer] });
    setSelection({ type: "text", id: layer.id });
  };

  const addSticker = (kind: StickerKind, emoji = "🔥") => {
    const sticker: Sticker = {
      id: uid(),
      kind,
      emoji,
      x: 0.82,
      y: 0.3,
      size: 0.2,
      color: kind === "arrow" ? "#ef4444" : "#facc15",
    };
    patch({ stickers: [...design.stickers, sticker] });
    setSelection({ type: "sticker", id: sticker.id });
  };

  const deleteSelected = () => {
    if (!selection) return;
    if (selection.type === "text")
      patch({ texts: design.texts.filter((l) => l.id !== selection.id) });
    if (selection.type === "sticker")
      patch({ stickers: design.stickers.filter((s) => s.id !== selection.id) });
    if (selection.type === "photo") patch({ photo: null });
    setSelection(null);
  };

  // --- Drag on canvas (mouse + touch) ---
  const pointerPos = (e: React.PointerEvent) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    return { x: (e.clientX - rect.left) / rect.width, y: (e.clientY - rect.top) / rect.height };
  };
  const hitTest = (x: number, y: number): Selection => {
    const inside = (key: string) => {
      const b = boxesRef.current.get(key);
      return b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
    };
    for (let i = design.stickers.length - 1; i >= 0; i--) {
      if (inside(design.stickers[i].id)) return { type: "sticker", id: design.stickers[i].id };
    }
    for (let i = design.texts.length - 1; i >= 0; i--) {
      if (inside(design.texts[i].id)) return { type: "text", id: design.texts[i].id };
    }
    if (design.photo && inside("photo")) return { type: "photo", id: "photo" };
    return null;
  };
  const layerPos = (sel: NonNullable<Selection>) => {
    if (sel.type === "photo") return design.photo;
    if (sel.type === "text") return design.texts.find((l) => l.id === sel.id);
    return design.stickers.find((s) => s.id === sel.id);
  };
  const onPointerDown = (e: React.PointerEvent) => {
    const pos = pointerPos(e);
    const hit = hitTest(pos.x, pos.y);
    setSelection(hit);
    if (hit) {
      const layer = layerPos(hit);
      if (layer) {
        dragRef.current = { sel: hit, dx: layer.x - pos.x, dy: layer.y - pos.y };
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
      }
    }
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const drag = dragRef.current;
    if (!drag) return;
    const pos = pointerPos(e);
    const nx = clamp(pos.x + drag.dx, 0, 1);
    const ny = clamp(pos.y + drag.dy, 0, 1);
    if (drag.sel.type === "text") patchText(drag.sel.id, { x: nx, y: ny });
    else if (drag.sel.type === "sticker") patchSticker(drag.sel.id, { x: nx, y: ny });
    else if (design.photo) patch({ photo: { ...design.photo, x: nx, y: ny } });
  };
  const endDrag = () => {
    dragRef.current = null;
  };

  const download = (format: "png" | "jpg") => {
    const canvas = document.createElement("canvas");
    canvas.width = size.w;
    canvas.height = size.h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    drawDesign(ctx, size.w, size.h, design, null);
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          toast.error("Download failed. Please try again.");
          return;
        }
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = downloadName(size, format);
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        toast.success(`Thumbnail downloaded (${size.w}×${size.h})`);
      },
      format === "png" ? "image/png" : "image/jpeg",
      0.92,
    );
  };

  const selText =
    selection?.type === "text" ? design.texts.find((l) => l.id === selection.id) : undefined;
  const selSticker =
    selection?.type === "sticker" ? design.stickers.find((s) => s.id === selection.id) : undefined;
  const templates = templatesForCategory(category);

  return (
    <div>
      {/* Template gallery — pehla eh dikhe, taan jo nava visitor chheti shuru kare */}
      <section aria-label="Ready templates">
        <h2 className="font-display text-xl font-bold sm:text-2xl">
          1. Choose a template ({THUMB_TEMPLATES.length} ready templates)
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Tap a template, then just change your text and photo — ready to download.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {TEMPLATE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors",
                category === cat
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border/60 bg-card/50 text-muted-foreground hover:text-foreground",
              )}
            >
              {cat === "Sab" ? "All" : cat}
            </button>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {templates.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => applyTemplate(tpl)}
              className={cn(
                "group overflow-hidden rounded-xl border-2 text-left transition-all hover:-translate-y-0.5 hover:shadow-glow",
                activeTemplate === tpl.id ? "border-primary" : "border-border/50",
              )}
            >
              <TemplatePreview tpl={tpl} w={size.w} h={size.h} />
              <span className="flex items-center justify-between bg-card/70 px-2.5 py-1.5 text-xs font-semibold">
                {tpl.name}
                <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                  {tpl.category}
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Editor */}
      <section ref={editorRef} aria-label="Thumbnail editor" className="mt-10 scroll-mt-24">
        <h2 className="font-display text-xl font-bold sm:text-2xl">2. Change your text and photo</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Drag text, photos or stickers on the canvas with your finger or mouse to move them. The settings for the selected item open below.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {THUMB_SIZES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSizeIdx(i)}
              className={cn(
                "rounded-xl border px-3.5 py-2 text-left transition-colors",
                i === sizeIdx
                  ? "border-primary bg-primary/15 text-foreground"
                  : "border-border/60 bg-card/50 text-muted-foreground hover:text-foreground",
              )}
            >
              <span className="block text-sm font-bold">{s.label}</span>
              <span className="block text-xs">{s.hint}</span>
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,1fr)_330px]">
          <div>
            <div
              className={cn(
                "mx-auto overflow-hidden rounded-xl border border-border/60 bg-black/40",
                size.id === "reel" && "max-w-[340px]",
              )}
            >
              <canvas
                ref={canvasRef}
                className="block h-auto w-full touch-none select-none"
                aria-label="Thumbnail preview — drag text, photo or stickers to move them"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button
                size="lg"
                onClick={() => download("png")}
                className="bg-gradient-to-r from-primary to-[oklch(0.68_0.2_30)] font-bold text-primary-foreground shadow-glow hover:opacity-90"
              >
                <Download className="mr-1.5 h-5 w-5" /> Download PNG
              </Button>
              <Button size="lg" variant="outline" onClick={() => download("jpg")}>
                <Download className="mr-1.5 h-5 w-5" /> JPG
              </Button>
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border/60 px-4 py-2 text-sm font-semibold hover:bg-muted/50">
                <ImagePlus className="h-4 w-4" /> Add your photo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => onPhoto(e.target.files?.[0])}
                />
              </label>
              <Button
                size="lg"
                variant="ghost"
                onClick={() =>
                  applyTemplate(
                    THUMB_TEMPLATES.find((t) => t.id === activeTemplate) ?? THUMB_TEMPLATES[0],
                  )
                }
              >
                <RotateCcw className="mr-1 h-4 w-4" /> Reset
              </Button>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Your photo stays on your phone or computer — it is never uploaded to a server. No login needed, completely free.
            </p>
          </div>

          <div className="space-y-4">
            {/* Photo controls */}
            {design.photo && (
              <div className="rounded-xl border border-border/60 bg-card/40 p-3.5">
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Photo
                </p>
                <label className="mt-2 block">
                  <span className="mb-1 block text-xs text-muted-foreground">Photo size</span>
                  <input
                    type="range"
                    min={0.15}
                    max={2.2}
                    step={0.01}
                    value={design.photo.wFrac}
                    onChange={(e) =>
                      patch({ photo: { ...design.photo!, wFrac: Number(e.target.value) } })
                    }
                    className="w-full accent-[oklch(0.76_0.17_55)]"
                  />
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" onClick={photoFullScreen}>
                    <Maximize className="mr-1 h-3.5 w-3.5" /> Full-screen photo
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-destructive"
                    onClick={() => {
                      patch({ photo: null });
                      setSelection(null);
                    }}
                  >
                    <Trash2 className="mr-1 h-3.5 w-3.5" /> Remove photo
                  </Button>
                </div>
              </div>
            )}

            {/* Background */}
            <div className="rounded-xl border border-border/60 bg-card/40 p-3.5">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Background colour
              </p>
              <div className="mt-2 grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="mb-1 block text-xs text-muted-foreground">Colour 1</span>
                  <input
                    type="color"
                    value={design.bg1}
                    onChange={(e) => patch({ bg1: e.target.value })}
                    className="h-10 w-full rounded-lg border border-border/60 bg-transparent"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs text-muted-foreground">Colour 2</span>
                  <input
                    type="color"
                    value={design.bg2}
                    onChange={(e) => patch({ bg2: e.target.value })}
                    className="h-10 w-full rounded-lg border border-border/60 bg-transparent"
                  />
                </label>
              </div>
              <label className="mt-3 flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={design.gradient}
                  onChange={(e) => patch({ gradient: e.target.checked })}
                  className="h-4 w-4 accent-[oklch(0.76_0.17_55)]"
                />
                Gradient (blend of two colours)
              </label>
              <label className="mt-3 block">
                <span className="mb-1 block text-xs text-muted-foreground">
                  Dark overlay on photo (keeps text readable) — {Math.round(design.darkness * 100)}
                  %
                </span>
                <input
                  type="range"
                  min={0}
                  max={0.8}
                  step={0.05}
                  value={design.darkness}
                  onChange={(e) => patch({ darkness: Number(e.target.value) })}
                  className="w-full accent-[oklch(0.76_0.17_55)]"
                />
              </label>
            </div>

            {/* Text layers */}
            <div className="rounded-xl border border-border/60 bg-card/40 p-3.5">
              <div className="flex items-center justify-between">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <Type className="h-3.5 w-3.5" /> Text lines
                </p>
                <Button size="sm" variant="ghost" onClick={addText}>
                  <Plus className="mr-0.5 h-4 w-4" /> Add line
                </Button>
              </div>
              <div className="mt-2 space-y-1">
                {design.texts.map((layer) => (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setSelection({ type: "text", id: layer.id })}
                    className={cn(
                      "block w-full truncate rounded-lg px-2.5 py-2 text-left text-sm font-semibold",
                      selection?.type === "text" && selection.id === layer.id
                        ? "bg-primary/15 text-primary"
                        : "text-muted-foreground hover:bg-muted/50",
                    )}
                  >
                    {layer.text.split("\n")[0] || "(empty)"}
                  </button>
                ))}
              </div>

              {selText && (
                <div className="mt-3 space-y-3 border-t border-border/60 pt-3">
                  <textarea
                    value={selText.text}
                    rows={2}
                    onChange={(e) => patchText(selText.id, { text: e.target.value })}
                    placeholder="Type your text — Hindi, Punjabi or English"
                    className="w-full rounded-lg border border-border/60 bg-background/60 px-3 py-2 text-base font-semibold"
                  />
                  <label className="block">
                    <span className="mb-1 block text-xs text-muted-foreground">Font style</span>
                    <select
                      value={selText.font}
                      onChange={(e) => patchText(selText.id, { font: e.target.value })}
                      className="w-full rounded-lg border border-border/60 bg-background/60 px-3 py-2 text-sm"
                    >
                      {FONT_OPTIONS.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs text-muted-foreground">Text size</span>
                    <input
                      type="range"
                      min={0.05}
                      max={0.4}
                      step={0.005}
                      value={selText.size}
                      onChange={(e) => patchText(selText.id, { size: Number(e.target.value) })}
                      className="w-full accent-[oklch(0.76_0.17_55)]"
                    />
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="block">
                      <span className="mb-1 block text-xs text-muted-foreground">Text colour</span>
                      <input
                        type="color"
                        value={selText.color}
                        onChange={(e) => patchText(selText.id, { color: e.target.value })}
                        className="h-10 w-full rounded-lg border border-border/60 bg-transparent"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-xs text-muted-foreground">Outline colour</span>
                      <input
                        type="color"
                        value={selText.outline}
                        onChange={(e) => patchText(selText.id, { outline: e.target.value })}
                        className="h-10 w-full rounded-lg border border-border/60 bg-transparent"
                      />
                    </label>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    <label className="flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={selText.bold}
                        onChange={(e) => patchText(selText.id, { bold: e.target.checked })}
                        className="h-4 w-4 accent-[oklch(0.76_0.17_55)]"
                      />{" "}
                      Bold
                    </label>
                    <label className="flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={selText.outlineOn}
                        onChange={(e) => patchText(selText.id, { outlineOn: e.target.checked })}
                        className="h-4 w-4 accent-[oklch(0.76_0.17_55)]"
                      />{" "}
                      Outline
                    </label>
                    <label className="flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={selText.shadow}
                        onChange={(e) => patchText(selText.id, { shadow: e.target.checked })}
                        className="h-4 w-4 accent-[oklch(0.76_0.17_55)]"
                      />{" "}
                      Shadow
                    </label>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-destructive"
                    onClick={deleteSelected}
                  >
                    <Trash2 className="mr-1 h-3.5 w-3.5" /> Delete this line
                  </Button>
                </div>
              )}
            </div>

            {/* Stickers */}
            <div className="rounded-xl border border-border/60 bg-card/40 p-3.5">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <Shapes className="h-3.5 w-3.5" /> Add a sticker
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                <Button size="sm" variant="outline" onClick={() => addSticker("arrow")}>
                  ➜ Arrow
                </Button>
                <Button size="sm" variant="outline" onClick={() => addSticker("circle")}>
                  ◯ Circle
                </Button>
                <Button size="sm" variant="outline" onClick={() => addSticker("star")}>
                  ★ Star
                </Button>
                {EMOJIS.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => addSticker("emoji", emoji)}
                    className="rounded-lg border border-border/60 px-2 py-1 text-lg leading-none hover:bg-muted/50"
                    aria-label={`Add emoji ${emoji}`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
              {selSticker && (
                <div className="mt-3 space-y-3 border-t border-border/60 pt-3">
                  <label className="block">
                    <span className="mb-1 block text-xs text-muted-foreground">Sticker size</span>
                    <input
                      type="range"
                      min={0.06}
                      max={0.45}
                      step={0.01}
                      value={selSticker.size}
                      onChange={(e) =>
                        patchSticker(selSticker.id, { size: Number(e.target.value) })
                      }
                      className="w-full accent-[oklch(0.76_0.17_55)]"
                    />
                  </label>
                  {selSticker.kind !== "emoji" && (
                    <label className="block">
                      <span className="mb-1 block text-xs text-muted-foreground">Sticker colour</span>
                      <input
                        type="color"
                        value={selSticker.color}
                        onChange={(e) => patchSticker(selSticker.id, { color: e.target.value })}
                        className="h-10 w-full rounded-lg border border-border/60 bg-transparent"
                      />
                    </label>
                  )}
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-destructive"
                    onClick={deleteSelected}
                  >
                    <Trash2 className="mr-1 h-3.5 w-3.5" /> Remove sticker
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

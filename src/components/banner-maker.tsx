import { useCallback, useEffect, useRef, useState } from "react";
import { Download, ImagePlus, Plus, Trash2, Type, Shapes, RotateCcw, Maximize } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { designFromTemplate, drawDesign } from "@/components/thumbnail-maker";
import {
  BANNER_SIZES,
  BANNER_TEMPLATES,
  BANNER_CATEGORIES,
  bannerTemplatesForCategory,
  bannerDownloadName,
  safeAreaRect,
} from "@/lib/banner-maker";
import { clamp, type StickerKind, type ThumbTemplate } from "@/lib/thumbnail-maker";

const FONT_OPTIONS = [
  { id: "Anton", label: "Anton (extra bold)" },
  { id: "Bebas Neue", label: "Bebas (tall)" },
  { id: "Oswald", label: "Oswald (clean)" },
  { id: "Hind", label: "Hind (Hindi/Punjabi)" },
];

const EMOJIS = ["🔥", "😱", "👀", "💰", "⭐", "❤️", "👍", "🎮", "😂", "🚨"];

type Design = ReturnType<typeof designFromTemplate>;
type TextLayer = Design["texts"][number];
type Sticker = Design["stickers"][number];
type Selection = { type: "text" | "sticker" | "photo"; id: string } | null;

const uid = () => Math.random().toString(36).slice(2, 9);

/**
 * Preview-only YouTube safe-area guide: shades everything outside the centre
 * 1235×338 area (what phone/desktop crops hide) and dashes its border.
 * Export never calls this, so the guide never appears in the download.
 */
export function drawSafeAreaGuide(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const rect = safeAreaRect(BANNER_SIZES[0]);
  if (!rect) return;
  const x = rect.x * w;
  const y = rect.y * h;
  const sw = rect.w * w;
  const sh = rect.h * h;
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,0.45)";
  ctx.fillRect(0, 0, w, y);
  ctx.fillRect(0, y + sh, w, h - y - sh);
  ctx.fillRect(0, y, x, sh);
  ctx.fillRect(x + sw, y, w - x - sw, sh);
  ctx.strokeStyle = "#22d3ee";
  ctx.lineWidth = Math.max(3, h * 0.004);
  ctx.setLineDash([h * 0.02, h * 0.014]);
  ctx.strokeRect(x, y, sw, sh);
  ctx.setLineDash([]);
  ctx.font = `700 ${Math.max(20, h * 0.026)}px Hind, system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#22d3ee";
  ctx.fillText("This centre area stays visible on phones — keep your name inside it", w / 2, y - h * 0.032);
  ctx.restore();
}

function TemplatePreview({ tpl, w, h }: { tpl: ThumbTemplate; w: number; h: number }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const scale = 480 / w;
    canvas.width = 480;
    canvas.height = Math.round(h * scale);
    drawDesign(ctx, canvas.width, canvas.height, designFromTemplate(tpl, null), null);
  }, [tpl, w, h]);
  return <canvas ref={ref} className="block h-auto w-full" aria-hidden="true" />;
}

export function BannerMaker() {
  const [sizeIdx, setSizeIdx] = useState(0);
  const size = BANNER_SIZES[sizeIdx];
  const [category, setCategory] = useState<string>("Sab");
  const [design, setDesign] = useState<Design>(() => designFromTemplate(BANNER_TEMPLATES[0], null));
  const [activeTemplate, setActiveTemplate] = useState(BANNER_TEMPLATES[0].id);
  const [selection, setSelection] = useState<Selection>(null);
  const [showSafeArea, setShowSafeArea] = useState(true);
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
    if (showSafeArea && size.id === "youtube-banner") drawSafeAreaGuide(ctx, size.w, size.h);
  }, [design, size, selection, fontsReady, showSafeArea]);

  const applyTemplate = (tpl: ThumbTemplate) => {
    setDesign((prev) => designFromTemplate(tpl, prev.photo));
    setActiveTemplate(tpl.id);
    setSelection(null);
    editorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    toast.success(`"${tpl.name}" template applied — now change the channel name`);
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
      setDesign((prev) => ({ ...prev, photo: { img, x: 0.74, y: 0.5, wFrac: 0.34 } }));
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
      darkness: Math.max(design.darkness, 0.35),
    });
  };

  const addText = () => {
    if (design.texts.length >= 4) {
      toast.error("Maximum 4 text lines — less text stays clearer on a banner.");
      return;
    }
    const layer: TextLayer = {
      id: uid(),
      text: "NEW TEXT",
      x: 0.5,
      y: 0.5,
      size: 0.05,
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
      x: 0.685,
      y: 0.46,
      size: 0.1,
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
    // Export draws the design only — no selection outline, no safe-area guide.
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
        a.download = bannerDownloadName(size, format);
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        toast.success(`Banner downloaded (${size.w}×${size.h})`);
      },
      format === "png" ? "image/png" : "image/jpeg",
      0.92,
    );
  };

  const selText =
    selection?.type === "text" ? design.texts.find((l) => l.id === selection.id) : undefined;
  const selSticker =
    selection?.type === "sticker" ? design.stickers.find((s) => s.id === selection.id) : undefined;
  const templates = bannerTemplatesForCategory(category);

  return (
    <div>
      {/* Template gallery — pehla eh dikhe, taan jo nava visitor chheti shuru kare */}
      <section aria-label="Ready banner templates">
        <h2 className="font-display text-xl font-bold sm:text-2xl">
          1. Choose a template ({BANNER_TEMPLATES.length} ready templates)
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Tap a template, then just change your channel name and photo — your banner is ready.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {BANNER_CATEGORIES.map((cat) => (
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
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
      <section ref={editorRef} aria-label="Banner editor" className="mt-10 scroll-mt-24">
        <h2 className="font-display text-xl font-bold sm:text-2xl">
          2. Change the channel name and photo
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Drag text, photos or stickers on the canvas with your finger or mouse to move them. The settings for the selected item open below.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {BANNER_SIZES.map((s, i) => (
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
            <div className="mx-auto overflow-hidden rounded-xl border border-border/60 bg-black/40">
              <canvas
                ref={canvasRef}
                className="block h-auto w-full touch-none select-none"
                aria-label="Banner preview — drag text, photo or stickers to move them"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
              />
            </div>
            {size.id === "youtube-banner" && (
              <label className="mt-3 flex items-start gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={showSafeArea}
                  onChange={(e) => setShowSafeArea(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[oklch(0.76_0.17_55)]"
                />
                <span>
                  <strong>Safe area guide:</strong> only the dashed centre area stays visible on phones, computers and TVs. Keep your channel name and important text inside it. The guide does not appear in the download.
                </span>
              </label>
            )}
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
                    BANNER_TEMPLATES.find((t) => t.id === activeTemplate) ?? BANNER_TEMPLATES[0],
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
                    min={0.1}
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
                    placeholder="Type your channel name or tagline — Hindi, Punjabi or English"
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
                      min={0.02}
                      max={0.25}
                      step={0.002}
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
                      min={0.03}
                      max={0.3}
                      step={0.005}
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

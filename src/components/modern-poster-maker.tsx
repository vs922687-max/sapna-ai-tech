import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Download, ImagePlus, MessageCircle, Sparkles, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { PosterPaymentDialog } from "@/components/poster-payment-dialog";
import { posterPaymentReceiptUrl } from "@/lib/poster-payment";
import {
  drawModernPoster, MODERN_SIZES, MODERN_TEMPLATES, MODERN_THEMES, posterFileName,
  type ModernPosterOptions, type ModernSize,
} from "@/lib/modern-posters";

const FONTS = ["Space Grotesk", "Anton", "Bebas Neue", "Oswald", "Inter"] as const;

function Slider({ label, value, min, max, step, onChange, format }: {
  label: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; format?: (v: number) => string;
}) {
  return (
    <label className="block">
      <span className="mb-1 flex items-center justify-between text-sm font-medium">
        {label}<span className="text-xs text-muted-foreground">{format ? format(value) : value}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} aria-label={label}
        onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-[var(--poster)]" />
    </label>
  );
}

export function ModernPosterMaker() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [templateId, setTemplateId] = useState("festival");
  const [size, setSize] = useState<ModernSize>("post");
  const [themeId, setThemeId] = useState("royal");
  const [headline, setHeadline] = useState(MODERN_TEMPLATES[0].headline);
  const [subtext, setSubtext] = useState(MODERN_TEMPLATES[0].subtext);
  const [badge, setBadge] = useState(MODERN_TEMPLATES[0].badge);
  const [shopName, setShopName] = useState("");
  const [phone, setPhone] = useState("");
  const [fontFamily, setFontFamily] = useState<string>("Space Grotesk");
  const [fontWeight, setFontWeight] = useState(800);
  const [headlineScale, setHeadlineScale] = useState(1);
  const [photoZoom, setPhotoZoom] = useState(1);
  const [photoX, setPhotoX] = useState(0);
  const [photoY, setPhotoY] = useState(0);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [paymentOpen, setPaymentOpen] = useState(false);

  const theme = MODERN_THEMES.find((t) => t.id === themeId) ?? MODERN_THEMES[0];
  const options: ModernPosterOptions = {
    headline, subtext, badge, shopName, phone, theme, fontFamily, fontWeight,
    headlineScale, photoZoom, photoX, photoY,
  };

  useEffect(() => {
    if (canvasRef.current) drawModernPoster(canvasRef.current, size, options, image, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size, headline, subtext, badge, shopName, phone, themeId, fontFamily, fontWeight, headlineScale, photoZoom, photoX, photoY, image]);

  useEffect(() => () => { if (previewUrl) URL.revokeObjectURL(previewUrl); }, [previewUrl]);

  const applyTemplate = (id: string) => {
    const tpl = MODERN_TEMPLATES.find((t) => t.id === id);
    if (!tpl) return;
    setTemplateId(id); setHeadline(tpl.headline); setSubtext(tpl.subtext); setBadge(tpl.badge);
  };

  const loadFile = useCallback((file?: File | null) => {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 10 * 1024 * 1024) {
      toast.error("10MB tak ki JPG, PNG ya WebP photo chunein."); return;
    }
    const url = URL.createObjectURL(file);
    const next = new Image();
    next.onload = () => { setPreviewUrl((old) => { if (old) URL.revokeObjectURL(old); return url; }); setImage(next); setPhotoZoom(1); setPhotoX(0); setPhotoY(0); };
    next.onerror = () => { URL.revokeObjectURL(url); toast.error("Photo load nahi hui."); };
    next.src = url;
  }, []);

  const renderBlob = (type: "image/png" | "image/jpeg"): Promise<Blob | null> =>
    new Promise((resolve) => {
      const canvas = document.createElement("canvas");
      drawModernPoster(canvas, size, options, image, true);
      canvas.toBlob(resolve, type, 0.92);
    });

  const download = async (ext: "png" | "jpg") => {
    const blob = await renderBlob(ext === "png" ? "image/png" : "image/jpeg");
    if (!blob) { toast.error("Download taiyar nahi hua. Dobara try karein."); return; }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = posterFileName(shopName, templateId, size, ext);
    document.body.appendChild(a); a.click(); a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
    toast.success(`Free poster ${ext.toUpperCase()} download ho gaya!`);
  };

  const shareWhatsApp = async () => {
    const blob = await renderBlob("image/png");
    const text = `${headline} — ${shopName || "Bharat AI Sathi"} se banaya gaya poster. Khud banayein: https://www.bharataisathi.com/poster-maker`;
    if (blob) {
      const file = new File([blob], posterFileName(shopName, templateId, size, "png"), { type: "image/png" });
      const nav = navigator as Navigator & { canShare?: (d: { files: File[] }) => boolean };
      if (nav.canShare?.({ files: [file] })) {
        try { await navigator.share({ files: [file], text }); return; } catch { /* user cancelled / unsupported */ }
      }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    toast.info("Poster download karke WhatsApp par attach kar dein.");
  };

  const field = (label: string, value: string, set: (v: string) => void, placeholder: string, maxLength = 70) => (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      <Input value={value} maxLength={maxLength} placeholder={placeholder} className="h-11"
        onChange={(e) => set(e.target.value)} />
    </label>
  );

  return (
    <>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(300px,400px)_minmax(0,1fr)]">
        <section className="glass-strong min-w-0 space-y-5 rounded-2xl border border-poster/30 p-5 shadow-elegant sm:p-6">
          <div className="flex items-center gap-2 text-poster">
            <Sparkles className="h-5 w-5" />
            <h2 className="font-display text-lg font-bold">Modern Poster Studio</h2>
          </div>

          <div>
            <span className="mb-2 block text-sm font-medium">1. Template Chuno</span>
            <div className="grid grid-cols-2 gap-2">
              {MODERN_TEMPLATES.map((tpl) => (
                <Button key={tpl.id} type="button" variant="outline" aria-pressed={templateId === tpl.id}
                  onClick={() => applyTemplate(tpl.id)}
                  className={cn("h-auto min-h-11 whitespace-normal text-xs sm:text-sm", templateId === tpl.id && "border-poster ring-2 ring-poster/40")}>
                  {templateId === tpl.id && <Check className="h-4 w-4 text-poster" />}{tpl.label}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <span className="mb-2 block text-sm font-medium">2. Size Chuno</span>
            <div className="grid grid-cols-2 gap-2">
              {MODERN_SIZES.map((s) => (
                <Button key={s.id} type="button" variant={size === s.id ? "default" : "outline"} aria-pressed={size === s.id}
                  onClick={() => setSize(s.id)} className="h-auto min-h-11 whitespace-normal text-xs sm:text-sm">
                  {s.label}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <span className="block text-sm font-medium">3. Apna Text Likho</span>
            {field("Headline (bada text)", headline, setHeadline, "Jaise: Flat 50% OFF", 60)}
            {field("Subtext (chhota text)", subtext, setSubtext, "Jaise: Sabhi items par chhoot", 90)}
            {field("Upar wala badge", badge, setBadge, "Jaise: SPECIAL OFFER", 30)}
            {field("Dukaan / Apna Naam", shopName, setShopName, "Jaise: Punjab Sweet House", 55)}
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">Phone / WhatsApp Number</span>
              <Input value={phone} inputMode="tel" placeholder="Jaise: 98765 43210" className="h-11"
                onChange={(e) => setPhone(e.target.value.replace(/[^0-9+ ]/g, "").slice(0, 16))} />
            </label>
          </div>

          <div>
            <span className="mb-2 block text-sm font-medium">4. Color Theme</span>
            <div className="grid grid-cols-4 gap-2">
              {MODERN_THEMES.map((t) => (
                <button key={t.id} type="button" aria-pressed={themeId === t.id} aria-label={t.label} title={t.label}
                  onClick={() => setThemeId(t.id)}
                  className={cn("h-12 rounded-xl border-2 transition-transform hover:scale-105", themeId === t.id ? "border-poster ring-2 ring-poster/40" : "border-transparent")}
                  style={{ background: `linear-gradient(135deg, ${t.colors[0]}, ${t.colors[1]}, ${t.colors[2]})` }} />
              ))}
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">{theme.label}</p>
          </div>

          <div className="space-y-4">
            <span className="block text-sm font-medium">5. Font Style</span>
            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="mb-1.5 block text-xs text-muted-foreground">Font</span>
                <select value={fontFamily} onChange={(e) => setFontFamily(e.target.value)}
                  className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm">
                  {FONTS.map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs text-muted-foreground">Bold kitna?</span>
                <select value={fontWeight} onChange={(e) => setFontWeight(Number(e.target.value))}
                  className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm">
                  <option value={600}>Normal Bold</option>
                  <option value={800}>Zyada Bold</option>
                  <option value={900}>Sabse Bold</option>
                </select>
              </label>
            </div>
            <Slider label="Headline size" value={headlineScale} min={0.7} max={1.4} step={0.05}
              onChange={setHeadlineScale} format={(v) => `${Math.round(v * 100)}%`} />
          </div>

          <div className="space-y-4">
            <span className="block text-sm font-medium">6. Photo Lagao (optional)</span>
            <div role="button" tabIndex={0} aria-label="Photo upload karein"
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") fileRef.current?.click(); }}
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); loadFile(e.dataTransfer.files[0]); }}
              className="flex min-h-28 cursor-pointer items-center justify-center rounded-xl border border-dashed border-border p-4 text-center transition-colors hover:border-poster/60">
              {previewUrl ? (
                <div className="relative">
                  <img src={previewUrl} alt="Poster photo preview" className="h-24 w-24 rounded-xl border-4 border-poster object-cover" />
                  <Button type="button" size="icon" variant="destructive" aria-label="Photo hatayein"
                    className="absolute -right-2 -top-2 h-7 w-7"
                    onClick={(e) => { e.stopPropagation(); setImage(null); setPreviewUrl(""); }}>
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              ) : (
                <div>
                  <ImagePlus className="mx-auto h-8 w-8 text-poster" />
                  <p className="mt-2 text-sm font-medium">Photo drop karein ya upload karein</p>
                  <p className="mt-1 text-xs text-muted-foreground">JPG, PNG, WebP • max 10MB • photo device par hi rahegi</p>
                </div>
              )}
            </div>
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden"
              onChange={(e) => loadFile(e.target.files?.[0])} />
            {image && (
              <>
                <Slider label="Photo zoom" value={photoZoom} min={1} max={2.5} step={0.05}
                  onChange={setPhotoZoom} format={(v) => `${v.toFixed(2)}x`} />
                <Slider label="Photo left-right" value={photoX} min={-40} max={40} step={1} onChange={setPhotoX} />
                <Slider label="Photo upar-neeche" value={photoY} min={-40} max={40} step={1} onChange={setPhotoY} />
              </>
            )}
          </div>
          <p className="text-center text-xs text-muted-foreground">100% browser mein banta hai • AI credits nahi lagenge • photo upload nahi hoti</p>
        </section>

        <section className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display font-bold">Live Preview</h2>
            <span className="text-xs text-muted-foreground">{MODERN_SIZES.find((s) => s.id === size)?.label}</span>
          </div>
          <div className="rounded-2xl border border-poster/30 bg-card/50 p-2 shadow-elegant sm:p-4">
            <canvas ref={canvasRef} data-testid="modern-poster-preview"
              aria-label="Live modern poster preview"
              className={cn("mx-auto block h-auto w-full rounded-xl", size === "post" ? "max-w-[620px]" : "max-w-[420px]")} />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Button type="button" variant="outline" size="lg" className="h-auto min-h-12 whitespace-normal" onClick={() => download("png")}>
              <Download /> Free PNG
            </Button>
            <Button type="button" variant="outline" size="lg" className="h-auto min-h-12 whitespace-normal" onClick={() => download("jpg")}>
              <Download /> Free JPG
            </Button>
            <Button type="button" size="lg" className="h-auto min-h-12 whitespace-normal bg-[#25D366] text-white hover:bg-[#1eb85a]" onClick={shareWhatsApp}>
              <MessageCircle /> WhatsApp Share
            </Button>
          </div>
          <Button type="button" size="lg" className="mt-3 h-auto min-h-12 w-full whitespace-normal bg-poster text-poster-foreground hover:bg-poster/90"
            onClick={() => setPaymentOpen(true)}>
            <Sparkles /> Order HD Poster (No Watermark) - ₹29
          </Button>
          <p className="mt-3 text-sm text-muted-foreground">
            Text, theme ya photo badalte hi preview turant update hota hai. Free download mein chhota watermark hai.
            Bina watermark HD poster ke liye purani QR payment aur manual receipt review lagu hai.
          </p>
        </section>
      </div>
      <PosterPaymentDialog
        open={paymentOpen}
        onOpenChange={setPaymentOpen}
        posterLabel="Modern Poster"
        receiptUrl={posterPaymentReceiptUrl(shopName, `Modern ${templateId} (${size})`)}
        onReceiptClick={() => {}}
      />
    </>
  );
}

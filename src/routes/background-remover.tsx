import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Copy, Download, Eraser, ImagePlus, Share2, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { BG_PAGE_URL, bgShareText, cleanAlpha, fitSize, floodFillRemove, outputFilename, pickModel } from "@/lib/background-remover";

const TITLE = "Free Image Background Remover — Transparent PNG Online | Bharat AI Sathi";
const DESCRIPTION = "Remove image background free online and download a transparent PNG. No login, no watermark, and your photo never leaves your device.";

export const Route = createFileRoute("/background-remover")({
  head: () => ({
    meta: [
      { title: TITLE }, { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" }, { property: "og:url", content: BG_PAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE }, { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: BG_PAGE_URL }],
  }),
  component: BgPage,
});

type BgChoice = "transparent" | "white" | "blue" | "green";
const BG_COLORS: Record<Exclude<BgChoice, "transparent">, string> = { white: "#ffffff", blue: "#2563eb", green: "#16a34a" };

async function downscale(file: File, maxSide: number): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const { width, height } = fitSize(bitmap.width, bitmap.height, maxSide);
  if (width === bitmap.width && height === bitmap.height) return file;
  const canvas = document.createElement("canvas"); canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext("2d"); if (!ctx) return file;
  ctx.drawImage(bitmap, 0, 0, width, height);
  return new Promise((resolve) => canvas.toBlob((b) => resolve(b ?? file), "image/png"));
}

async function cleanEdges(blob: Blob): Promise<Blob> {
  const bitmap = await createImageBitmap(blob);
  const canvas = document.createElement("canvas"); canvas.width = bitmap.width; canvas.height = bitmap.height;
  const ctx = canvas.getContext("2d"); if (!ctx) return blob;
  ctx.drawImage(bitmap, 0, 0);
  const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
  img.data.set(cleanAlpha(img.data));
  ctx.putImageData(img, 0, 0);
  return new Promise((resolve) => canvas.toBlob((b) => resolve(b ?? blob), "image/png"));
}

async function removeWithAi(file: File, onProgress: (msg: string) => void): Promise<Blob> {
  // Lazy-load the AI model only when the user clicks Remove. The model runs
  // in the browser; the photo is never uploaded to any server.
  // Phones get the smaller quint8 model: the fp16 model (~88MB) often
  // fails or runs out of memory on phones, which used to drop users to the
  // weak plain-colour fallback and bad results. If the first model fails,
  // retry with the other model before giving up.
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const mobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
  const first = pickModel({ mobile, deviceMemory: nav.deviceMemory, saveData: nav.connection?.saveData });
  const models = first === "isnet_fp16" ? ["isnet_fp16", "isnet_quint8"] : ["isnet_quint8", "isnet_fp16"];
  const input = await downscale(file, mobile ? 1280 : 1600);
  const cdns = [
    "https://esm.sh/@imgly/background-removal@1.7.0",
    "https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.7.0/+esm",
  ];
  let lastError: unknown;
  for (const model of models) {
    const config = {
      publicPath: "https://staticimgly.com/@imgly/background-removal-data/1.7.0/dist/",
      model,
      device: "cpu",
      proxyToWorker: false,
      output: { format: "image/png", quality: 1, type: "foreground" },
      progress: (key: string, current: number, total: number) => {
        if (total > 0 && current < total) onProgress(`AI model load ho reha hai… ${Math.round((current / total) * 100)}% (sirf pehli vaar, model vadda hai)`);
        else onProgress("Background hataya ja reha hai… thoda sabar karo");
      },
    };
    for (const url of cdns) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const mod: any = await import(/* @vite-ignore */ url);
        const removeBackground = mod.removeBackground ?? mod.default;
        if (typeof removeBackground !== "function") throw new Error("AI model unavailable");
        const blob = (await removeBackground(input, config)) as Blob;
        return await cleanEdges(blob);
      } catch (e) {
        lastError = e;
      }
    }
    onProgress("Ik hor tareeka try kar reha haan…");
  }
  throw lastError instanceof Error ? lastError : new Error("AI model unavailable");
}

async function removePlainBackground(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas"); canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext("2d"); if (!ctx) throw new Error("Canvas not available");
  ctx.drawImage(bitmap, 0, 0, width, height);
  const img = ctx.getImageData(0, 0, width, height);
  img.data.set(floodFillRemove(img.data, width, height));
  ctx.putImageData(img, 0, 0);
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Export failed"))), "image/png"));
}

function BgPage() {
  const [file, setFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [method, setMethod] = useState<"ai" | "plain" | null>(null);
  const [bg, setBg] = useState<BgChoice>("transparent");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const pick = (f: File | undefined) => {
    if (!f) return;
    if (!/^image\/(jpeg|png|webp)$/.test(f.type)) { setError("Please choose a JPG, PNG or WebP image. iPhone HEIC photos: change Camera format to Most Compatible, or use a screenshot."); return; }
    setError(""); setFile(f); setResultUrl(null); setMethod(null); setStatus("");
    setOriginalUrl(URL.createObjectURL(f));
  };

  const run = async () => {
    if (!file || busy) return;
    setBusy(true); setError(""); setStatus("Starting…");
    try {
      const blob = await removeWithAi(file, setStatus);
      setResultUrl(URL.createObjectURL(blob)); setMethod("ai"); setStatus("Done! Background removed with AI.");
    } catch (aiError) {
      try {
        const reason = aiError instanceof Error ? aiError.message : "";
        setStatus(`AI mode failed${reason ? ` (${reason.slice(0, 120)})` : ""}. Trying plain-background mode…`);
        const blob = await removePlainBackground(file);
        setResultUrl(URL.createObjectURL(blob)); setMethod("plain");
        setStatus("Done with plain-background mode — this works best when the background is one plain colour. For busy backgrounds, try again on a faster connection for AI mode.");
      } catch {
        setError("Sorry, background removal failed on this device. Please try a smaller JPG/PNG photo or a faster connection.");
        setStatus("");
      }
    } finally { setBusy(false); }
  };

  const download = async (kind: "png" | "jpg") => {
    if (!resultUrl || !file) return;
    if (kind === "png" && bg === "transparent") {
      const a = document.createElement("a"); a.href = resultUrl; a.download = outputFilename(file.name, "png"); a.click(); return;
    }
    const img = new Image(); img.src = resultUrl; await img.decode();
    const canvas = document.createElement("canvas"); canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    ctx.fillStyle = bg === "transparent" ? "#ffffff" : BG_COLORS[bg]; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);
    canvas.toBlob((b) => {
      if (!b) return;
      const a = document.createElement("a"); a.href = URL.createObjectURL(b);
      a.download = outputFilename(file.name, kind); a.click();
    }, kind === "png" ? "image/png" : "image/jpeg", 0.92);
  };

  const checker = { backgroundImage: "linear-gradient(45deg,#ccc 25%,transparent 25%),linear-gradient(-45deg,#ccc 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#ccc 75%),linear-gradient(-45deg,transparent 75%,#ccc 75%)", backgroundSize: "20px 20px", backgroundPosition: "0 0,0 10px,10px -10px,-10px 0" } as const;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-3xl font-bold">Free Image Background Remover</h1>
        <p className="mt-2 text-muted-foreground">Photo da background ik click ch hatao te transparent PNG download karo. Free, no login, no watermark.</p>
        <p className="mt-3 flex items-start gap-2 rounded-lg bg-muted p-3 text-sm"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" /> Your photo never leaves your device — removal happens in your browser. First AI use downloads a large model, so it can take a minute on slow internet.</p>

        <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
        <Button className="mt-6" size="lg" onClick={() => inputRef.current?.click()}><ImagePlus className="mr-2 h-5 w-5" /> Choose photo</Button>
        {error && <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

        {originalUrl && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <figure><figcaption className="mb-2 text-sm font-medium">Original</figcaption><img src={originalUrl} alt="Original" className="max-h-80 w-full rounded-xl border object-contain" /></figure>
            <figure>
              <figcaption className="mb-2 text-sm font-medium">Result {method ? `(${method === "ai" ? "AI" : "plain-background"} mode)` : ""}</figcaption>
              {resultUrl
                ? <div className="rounded-xl border" style={bg === "transparent" ? checker : { background: BG_COLORS[bg] }}><img src={resultUrl} alt="Background removed" className="max-h-80 w-full object-contain" /></div>
                : <div className="flex h-40 items-center justify-center rounded-xl border text-sm text-muted-foreground">Result will appear here</div>}
            </figure>
          </div>
        )}

        {file && !resultUrl && <Button className="mt-5" size="lg" disabled={busy} onClick={run}><Eraser className="mr-2 h-5 w-5" /> {busy ? "Removing…" : "Remove background"}</Button>}
        {status && <p className="mt-3 text-sm text-muted-foreground" role="status">{status}</p>}

        {resultUrl && (
          <>
            <div className="mt-5 flex flex-wrap gap-2">
              {(["transparent", "white", "blue", "green"] as BgChoice[]).map((c) => (
                <Button key={c} size="sm" variant={bg === c ? "default" : "outline"} onClick={() => setBg(c)}>{c}</Button>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button onClick={() => download("png")}><Download className="mr-2 h-4 w-4" /> Download PNG</Button>
              <Button variant="outline" onClick={() => download("jpg")}><Download className="mr-2 h-4 w-4" /> Download JPG (with background)</Button>
              <Button variant="ghost" onClick={() => { setResultUrl(null); setMethod(null); setStatus(""); }}>Try again</Button>
            </div>
          </>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          <Button asChild variant="outline"><a href={`https://wa.me/?text=${encodeURIComponent(bgShareText())}`} target="_blank" rel="noreferrer"><Share2 className="mr-2 h-4 w-4" /> WhatsApp share</a></Button>
          <Button variant="outline" onClick={async () => { await navigator.clipboard.writeText(BG_PAGE_URL); setCopied(true); }}><Copy className="mr-2 h-4 w-4" /> {copied ? "Copied!" : "Copy link"}</Button>
        </div>

        <nav className="mt-8 flex flex-wrap gap-3 text-sm">
          <Link className="underline" to="/english-speaking-practice">English Speaking Practice</Link>
          <Link className="underline" to="/photo-signature-size">Photo / Signature Size</Link>
          <Link className="underline" to="/document-pdf-maker">Document PDF Maker</Link>
          <Link className="underline" to="/mera-haq-checker">Mera Haq Checker</Link>
        </nav>
      </main>
      <SiteFooter />
    </div>
  );
}

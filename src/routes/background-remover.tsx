import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Copy, Download, Eraser, ImagePlus, Share2, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { BG_PAGE_URL, bgShareText, fitSize, refineAlpha, floodFillRemove, outputFilename, pickModel } from "@/lib/background-remover";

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
  img.data.set(refineAlpha(img.data, canvas.width, canvas.height));
  ctx.putImageData(img, 0, 0);
  return new Promise((resolve) => canvas.toBlob((b) => resolve(b ?? blob), "image/png"));
}

async function removeWithAi(file: File, onProgress: (msg: string) => void): Promise<Blob> {
  // Lazy-load the AI model only when the user clicks Remove. The model runs
  // in the browser; the photo is never uploaded to any server.
  // Quality first: fp16 keeps subject parts (phone in hand, hair) that the
  // smaller quint8 model drops. If fp16 fails/OOMs, retry quint8 before
  // giving up to the plain-colour fallback.
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const mobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
  const first = pickModel({ mobile, deviceMemory: nav.deviceMemory, saveData: nav.connection?.saveData });
  const models = first === "isnet_fp16" ? ["isnet_fp16", "isnet_quint8"] : ["isnet_quint8", "isnet_fp16"];
  const input = await downscale(file, mobile ? 1600 : 2048);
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
        if (total > 0 && current < total) onProgress(`Loading the AI model… ${Math.round((current / total) * 100)}% (first time only; the model is large)`);
        else onProgress("Removing the background… please wait a moment");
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
    onProgress("Trying another method…");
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
        <p className="mt-2 text-muted-foreground">Remove the background from a photo in one click and download a transparent PNG. It is free, with no login and no watermark.</p>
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


        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">What this tool does</h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              This free background remover cuts the person or product out of your photo and gives
              you a clean image with a transparent background, ready to place on a poster,
              thumbnail, form or catalogue. You can also put a plain white, blue or green
              background behind the cut-out and download it as a PNG or JPG. There is no login and
              no watermark, and your photo never leaves your phone or computer because the work
              happens inside your own browser.
            </p>
          </div>

          <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">How to use it</h2>
          <ol className="mt-5 list-decimal space-y-3 pl-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <li>Tap <strong className="text-foreground">Choose photo</strong> and select a clear JPG, PNG or WebP photo from your phone or computer.</li>
            <li>Tap <strong className="text-foreground">Remove background</strong> and wait. The first time, the AI model downloads into your browser, so on slow internet it can take up to a minute. Later photos are quicker.</li>
            <li>Check the result. The chequered area shows the transparent part. If the edges look rough, try a brighter photo where the face and hair stand out clearly from what is behind them.</li>
            <li>Choose transparent, white, blue or green, depending on where the photo will be used.</li>
            <li>Download the PNG for posters and thumbnails, or the JPG with a coloured background for forms and sharing on WhatsApp.</li>
          </ol>

          <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">Five rules for a clean result</h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              <strong className="text-foreground">1. Use a clear, well-lit photo.</strong> The
              clearer the photo, the cleaner the cut-out. A photo taken standing in front of a
              plain wall in daylight works best. For example, a student in Ludhiana preparing an
              SSC or bank form photo should stand against a plain wall, remove the background,
              choose white, and then set the exact size with our{" "}
              <Link to="/photo-signature-size" className="text-primary hover:underline">
                Photo / Signature Size
              </Link>{" "}
              tool, because government forms usually ask for a white or light background.
            </p>
            <p>
              <strong className="text-foreground">2. Give the first run some time.</strong> The AI
              model downloads into your browser only on the first use. After that it stays in the
              browser, so the next photo is faster. Your photo is not uploaded to any server at
              any stage.
            </p>
            <p>
              <strong className="text-foreground">3. Download the transparent PNG for design work.</strong>{" "}
              A transparent PNG sits cleanly on any colour. A kirana shop owner in Amritsar, for
              instance, can photograph a packet of atta or a bottle of mustard oil, remove the
              background, and place the product neatly on a WhatsApp catalogue image or a Diwali
              offer poster without the cluttered shelf behind it.
            </p>
            <p>
              <strong className="text-foreground">4. Use it before making a thumbnail or poster.</strong>{" "}
              Put the cut-out photo into our{" "}
              <Link to="/thumbnail-maker" className="text-primary hover:underline">
                Thumbnail Maker
              </Link>{" "}
              or{" "}
              <Link to="/poster-maker" className="text-primary hover:underline">
                Poster Maker
              </Link>
              . A large, clear face with no background clutter is what makes people stop and tap
              on a YouTube video or a Facebook post.
            </p>
            <p>
              <strong className="text-foreground">5. Know the fallback.</strong> If AI mode fails
              on your device or connection, the tool automatically tries plain-background mode,
              which works well when the background is one plain colour. For a busy background,
              such as a crowded bazaar, try again on a faster connection so AI mode can run.
              iPhone HEIC photos are not accepted; take a screenshot or set the camera format to
              Most Compatible first.
            </p>
          </div>

          <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">Frequently asked questions</h2>
          <div className="mt-5 space-y-3">
            {[
              {
                q: "Is this tool really free? Do I need to log in?",
                a: "Yes, it is completely free and no login is needed. Choose a photo, tap Remove background and download the PNG. No watermark is added.",
              },
              {
                q: "Where does my photo go? Is it uploaded to a server?",
                a: "No. The background is removed inside the browser on your own phone or computer. Your photo is not sent to our server, so a private photo stays private.",
              },
              {
                q: "Why does it take so long the first time?",
                a: "The AI model downloads into your browser on the first use, and it is a large file, so slow internet can mean a wait of up to a minute. After that the model is already in the browser and later photos finish much faster.",
              },
              {
                q: "Which photos work best, and what if AI mode fails?",
                a: "JPG, PNG and WebP photos work. A clear, bright photo where the face and hair stand out from the background gives the best result. If AI mode fails, the tool automatically tries plain-background mode, which suits a single plain colour behind the subject; for busy backgrounds, retry on a faster connection.",
              },
            ].map((f) => (
              <details key={f.q} className="glass rounded-2xl border border-border/60 p-5">
                <summary className="cursor-pointer list-none text-sm font-semibold sm:text-base">
                  {f.q}
                </summary>
                <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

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

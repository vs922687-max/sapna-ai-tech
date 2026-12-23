import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Copy,
  Download,
  FileText,
  ImagePlus,
  RotateCw,
  Share2,
  ShieldCheck,
  Trash2,
  TriangleAlert,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import {
  DOCUMENT_PDF_PAGE_URL,
  SIZE_PRESETS_KB,
  allocateBudgets,
  assessBudget,
  buildPdf,
  formatBytes,
  pdfFilename,
  toolShareText,
  type PdfPageImage,
} from "@/lib/document-pdf";

const TITLE = "Sarkari Document PDF Maker — 100 KB / 200 KB PDF Free | Bharat AI Sathi";
const DESCRIPTION =
  "Documents ki photo se sarkari form ke liye sahi size ki PDF banao — 100 KB, 200 KB, 500 KB ya 1 MB ke andar. Free, bina login, documents phone se bahar nahi jaate.";
const PAGE_URL = DOCUMENT_PDF_PAGE_URL;
const MAX_PAGES = 20;

export const Route = createFileRoute("/document-pdf-maker")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: DocumentPdfPage,
});

interface DocItem {
  id: string;
  file: File;
  name: string;
  previewUrl: string;
  originalBytes: number;
  width: number;
  height: number;
  rotation: 0 | 90 | 180 | 270;
  resultBytes: number | null;
}

interface PdfResult {
  url: string;
  bytes: number;
  filename: string;
  overTarget: boolean;
  lowReadability: boolean;
}

function newId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `d-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

const canvasToBlob = (canvas: HTMLCanvasElement, quality: number) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));

/**
 * Compress one document photo to fit its byte budget: start from a sensible
 * resolution for the budget, then lower JPEG quality, then resolution,
 * until it fits. Returns the best (largest) version that fits, or the
 * smallest we could make if even that is over budget.
 */
async function compressToBudget(
  item: DocItem,
  budgetBytes: number,
): Promise<{ page: PdfPageImage; bytes: number; finalWidth: number }> {
  const bitmap = await createImageBitmap(item.file);
  const rotated = item.rotation === 90 || item.rotation === 270;
  const srcW = rotated ? bitmap.height : bitmap.width;
  const srcH = rotated ? bitmap.width : bitmap.height;

  const startMaxDim =
    budgetBytes >= 150 * 1024 ? 1800 : budgetBytes >= 80 * 1024 ? 1600 : budgetBytes >= 40 * 1024 ? 1300 : budgetBytes >= 20 * 1024 ? 1050 : 850;
  const dims = [startMaxDim, 1400, 1200, 1000, 850, 700, 550, 420].filter(
    (d, i, arr) => d <= startMaxDim && arr.indexOf(d) === i,
  );

  let smallest: { blob: Blob; width: number; height: number } | null = null;
  for (const maxDim of dims) {
    const scale = Math.min(1, maxDim / Math.max(srcW, srcH));
    const width = Math.max(1, Math.round(srcW * scale));
    const height = Math.max(1, Math.round(srcH * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas not available");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.translate(width / 2, height / 2);
    ctx.rotate((item.rotation * Math.PI) / 180);
    const drawW = rotated ? height : width;
    const drawH = rotated ? width : height;
    ctx.drawImage(bitmap, -drawW / 2, -drawH / 2, drawW, drawH);

    for (let quality = 0.88; quality >= 0.3; quality -= 0.09) {
      const blob = await canvasToBlob(canvas, quality);
      if (!blob) continue;
      if (!smallest || blob.size < smallest.blob.size) smallest = { blob, width, height };
      if (blob.size <= budgetBytes) {
        const jpeg = new Uint8Array(await blob.arrayBuffer());
        return { page: { jpeg, width, height }, bytes: blob.size, finalWidth: Math.min(width, height) };
      }
    }
  }
  if (!smallest) throw new Error("Photo process nahi ho payi");
  const jpeg = new Uint8Array(await smallest.blob.arrayBuffer());
  return {
    page: { jpeg, width: smallest.width, height: smallest.height },
    bytes: smallest.blob.size,
    finalWidth: Math.min(smallest.width, smallest.height),
  };
}

function DocumentPdfPage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [items, setItems] = useState<DocItem[]>([]);
  const [presetKb, setPresetKb] = useState<number>(200);
  const [customKb, setCustomKb] = useState("");
  const [useCustom, setUseCustom] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<PdfResult | null>(null);
  const [copied, setCopied] = useState(false);
  const itemsRef = useRef<DocItem[]>([]);
  itemsRef.current = items;

  // Revoke preview URLs when leaving the page.
  useEffect(
    () => () => {
      itemsRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    },
    [],
  );

  const targetKb = useCustom ? Number(customKb) : presetKb;
  const targetBytes = Math.round(targetKb * 1024);
  const originalTotal = items.reduce((sum, item) => sum + item.originalBytes, 0);

  const budgetWarning = useMemo(() => {
    if (items.length === 0 || !Number.isFinite(targetBytes) || targetBytes <= 0) return null;
    const { budgets } = allocateBudgets(
      targetBytes,
      items.map((item) => Math.sqrt(item.width * item.height)),
    );
    const smallest = Math.min(...budgets);
    return assessBudget(smallest);
  }, [items, targetBytes]);

  const addFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setError("");
    setResult(null);
    const room = MAX_PAGES - items.length;
    if (room <= 0) {
      setError(`Ek PDF mein zyada se zyada ${MAX_PAGES} page rakh sakte ho.`);
      return;
    }
    const chosen = Array.from(files).slice(0, room);
    const added: DocItem[] = [];
    for (const file of chosen) {
      const isHeic = /heic|heif/i.test(file.type) || /\.(heic|heif)$/i.test(file.name);
      if (isHeic) {
        setError(
          `"${file.name}" iPhone ki HEIC photo hai, jo browser mein nahi khulti. Phone ki Settings mein Camera format "Most Compatible" (JPG) karo, ya photo ka screenshot leke woh chuno.`,
        );
        continue;
      }
      try {
        const bitmap = await createImageBitmap(file);
        added.push({
          id: newId(),
          file,
          name: file.name,
          previewUrl: URL.createObjectURL(file),
          originalBytes: file.size,
          width: bitmap.width,
          height: bitmap.height,
          rotation: 0,
          resultBytes: null,
        });
        bitmap.close();
      } catch {
        setError(`"${file.name}" khul nahi payi. JPG, PNG ya WebP photo chuno.`);
      }
    }
    if (added.length > 0) setItems((prev) => [...prev, ...added]);
    if (inputRef.current) inputRef.current.value = "";
  };

  const move = (index: number, direction: -1 | 1) => {
    setResult(null);
    setItems((prev) => {
      const next = [...prev];
      const target = index + direction;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const generate = async () => {
    setError("");
    if (items.length === 0) {
      setError("Pehle document ki photo chuno.");
      return;
    }
    if (!Number.isFinite(targetKb) || targetKb < 20 || targetKb > 10240) {
      setError("Size 20 KB se 10240 KB (10 MB) ke beech rakho.");
      return;
    }
    setBusy(true);
    setResult(null);
    try {
      const weights = items.map((item) => Math.sqrt(item.width * item.height));
      let factor = 1;
      let pdf: Uint8Array | null = null;
      let sizes: number[] = [];
      let lowReadability = false;
      // Up to two passes: if the real PDF still crosses the target, shrink
      // budgets proportionally and compress again.
      for (let attempt = 0; attempt < 2; attempt += 1) {
        const { budgets } = allocateBudgets(Math.round(targetBytes * factor), weights);
        const pages: PdfPageImage[] = [];
        sizes = [];
        lowReadability = false;
        for (let i = 0; i < items.length; i += 1) {
          const compressed = await compressToBudget(items[i], budgets[i]);
          pages.push(compressed.page);
          sizes.push(compressed.bytes);
          if (compressed.finalWidth < 650 || assessBudget(budgets[i]) === "too-small") {
            lowReadability = true;
          }
        }
        pdf = buildPdf(pages);
        if (pdf.length <= targetBytes) break;
        factor *= (targetBytes / pdf.length) * 0.97;
      }
      if (!pdf) throw new Error("PDF nahi ban payi");
      setItems((prev) => prev.map((item, i) => ({ ...item, resultBytes: sizes[i] ?? null })));
      const blob = new Blob([pdf.buffer as ArrayBuffer], { type: "application/pdf" });
      setResult({
        url: URL.createObjectURL(blob),
        bytes: pdf.length,
        filename: pdfFilename(),
        overTarget: pdf.length > targetBytes,
        lowReadability,
      });
    } catch {
      setError("PDF banane mein dikkat aayi. Photo dobara chun ke try karo.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 pb-16 pt-12 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Document PDF Maker · ਦਸਤਾਵੇਜ਼ PDF ਬਣਾਓ
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-5xl">
          Documents ki PDF <span className="text-gradient-tricolor">sahi KB size mein</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Aadhaar, marksheet, certificate — jo bhi document form mein upload karna hai, uski photo
          chuno aur 100 KB, 200 KB, 500 KB ya 1 MB ke andar ki PDF bana lo. Bilkul free, login ki
          zaroorat nahi.
        </p>
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[oklch(0.66_0.16_155)]/40 bg-[oklch(0.66_0.16_155)]/10 p-4">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[oklch(0.72_0.16_155)]" />
          <p className="text-base font-semibold">
            Aapke documents aapke phone se bahar nahi jaate.{" "}
            <span className="font-normal text-muted-foreground">
              PDF aapke browser mein banti hai, server par kuch upload nahi hota. Hum Aadhaar
              number, bank detail ya OTP nahi maangte. Bharat AI Sathi government website nahi hai —
              size aur format hamesha official notification mein confirm karein.
            </span>
          </p>
        </div>

        <section className="glass mt-8 rounded-3xl border border-border/60 p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold">1. Document ki photo chuno</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Ek saath kai photo chun sakte ho (zyada se zyada {MAX_PAGES} page). JPG, PNG ya WebP
            chalegi. iPhone ki HEIC photo browser mein nahi khulti — JPG ya screenshot use karo.
          </p>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
            multiple
            className="hidden"
            onChange={(event) => void addFiles(event.target.files)}
          />
          <Button size="lg" className="mt-4 w-full text-base sm:w-auto" onClick={() => inputRef.current?.click()}>
            <ImagePlus className="h-5 w-5" /> Photo chuno
          </Button>
          {items.length > 0 && (
            <p className="mt-3 text-sm text-muted-foreground">
              {items.length} page chune gaye · asal size kul {formatBytes(originalTotal)}
            </p>
          )}

          {items.length > 0 && (
            <ol className="mt-5 space-y-3">
              {items.map((item, index) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card/60 p-3"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/15 text-sm font-bold text-primary">
                    {index + 1}
                  </span>
                  <img
                    src={item.previewUrl}
                    alt={`Page ${index + 1}: ${item.name}`}
                    className="h-16 w-12 shrink-0 rounded-lg border border-border/60 object-cover"
                    style={{ transform: `rotate(${item.rotation}deg)` }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatBytes(item.originalBytes)}
                      {item.resultBytes !== null && (
                        <>
                          {" "}→ <strong className="text-foreground">{formatBytes(item.resultBytes)}</strong> PDF mein
                        </>
                      )}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <Button type="button" size="sm" variant="outline" aria-label="Upar karo" disabled={index === 0} onClick={() => move(index, -1)}>
                      <ArrowUp className="h-4 w-4" />
                    </Button>
                    <Button type="button" size="sm" variant="outline" aria-label="Neeche karo" disabled={index === items.length - 1} onClick={() => move(index, 1)}>
                      <ArrowDown className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      aria-label="Photo ghumao"
                      onClick={() => {
                        setResult(null);
                        setItems((prev) =>
                          prev.map((p) =>
                            p.id === item.id
                              ? { ...p, rotation: ((p.rotation + 90) % 360) as DocItem["rotation"], resultBytes: null }
                              : p,
                          ),
                        );
                      }}
                    >
                      <RotateCw className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      aria-label="Hatao"
                      onClick={() => {
                        URL.revokeObjectURL(item.previewUrl);
                        setResult(null);
                        setItems((prev) => prev.filter((p) => p.id !== item.id));
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </li>
              ))}
            </ol>
          )}

          <h2 className="mt-8 font-display text-xl font-bold">2. PDF ka size chuno</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Form mein jo limit likhi hai, wahi chuno. Page A4 size ke honge.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {SIZE_PRESETS_KB.map((kb) => (
              <Button
                key={kb}
                type="button"
                size="lg"
                variant={!useCustom && presetKb === kb ? "default" : "outline"}
                onClick={() => {
                  setUseCustom(false);
                  setPresetKb(kb);
                  setResult(null);
                }}
              >
                {kb >= 1024 ? "1 MB" : `${kb} KB`} ke andar
              </Button>
            ))}
            <Button
              type="button"
              size="lg"
              variant={useCustom ? "default" : "outline"}
              onClick={() => setUseCustom(true)}
            >
              Apna size
            </Button>
          </div>
          {useCustom && (
            <label className="mt-4 block max-w-xs">
              <span className="mb-2 block text-sm font-semibold">Size KB mein likho</span>
              <input
                type="number"
                inputMode="numeric"
                min={20}
                max={10240}
                value={customKb}
                onChange={(e) => {
                  setCustomKb(e.target.value);
                  setResult(null);
                }}
                placeholder="Jaise: 300"
                className="w-full rounded-xl border border-border/60 bg-card px-3 py-3 text-base outline-none focus:border-primary/60"
              />
            </label>
          )}

          {budgetWarning === "too-small" && (
            <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/50 bg-amber-500/10 p-3 text-sm font-semibold text-amber-700 dark:text-amber-400">
              <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" />
              Itne chhote size mein {items.length} page ki likhai dhundli ho sakti hai. Ho sake to
              bada size chuno, ya page kam karo — form reject hone ka risk rehta hai.
            </p>
          )}
          {budgetWarning === "tight" && (
            <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-700 dark:text-amber-400">
              <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" />
              Yeh size thoda tight hai — PDF banne ke baad zoom karke check kar lena ki likhai saaf
              padh sakte ho.
            </p>
          )}

          {error && (
            <p className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-sm font-semibold text-red-600 dark:text-red-400">
              {error}
            </p>
          )}

          <Button size="lg" className="mt-6 w-full text-base" disabled={busy || items.length === 0} onClick={() => void generate()}>
            <FileText className="h-5 w-5" /> {busy ? "PDF ban rahi hai…" : "PDF banao — Free"}
          </Button>

          {result && (
            <div className="mt-6 rounded-2xl border border-[oklch(0.66_0.16_155)]/40 bg-[oklch(0.66_0.16_155)]/10 p-5 text-center">
              <p className="text-base">
                PDF taiyaar hai: <strong>{formatBytes(result.bytes)}</strong>
                {result.overTarget ? (
                  <span className="text-red-600 dark:text-red-400">
                    {" "}— yeh chune hue size se thodi badi hai, bada size chun ke dobara banao.
                  </span>
                ) : (
                  <> — chune hue size ke andar hai.</>
                )}
              </p>
              {result.lowReadability && (
                <p className="mt-2 text-sm font-semibold text-amber-700 dark:text-amber-400">
                  Dhyaan do: kuch page ki likhai dhundli ho sakti hai. Download karke zoom mein
                  zaroor check karo.
                </p>
              )}
              <Button asChild size="lg" className="mt-4 w-full text-base sm:w-auto">
                <a href={result.url} download={result.filename}>
                  <Download className="h-5 w-5" /> PDF download karo
                </a>
              </Button>
            </div>
          )}
        </section>

        <section className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg" className="bg-[oklch(0.62_0.17_155)] text-white hover:opacity-90">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(toolShareText())}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Share2 className="h-4 w-4" /> Dost ko WhatsApp par bhejo
            </a>
          </Button>
          <Button
            type="button"
            size="lg"
            variant="outline"
            onClick={async () => {
              await navigator.clipboard.writeText(PAGE_URL);
              setCopied(true);
            }}
          >
            <Copy className="h-4 w-4" /> {copied ? "Link copy ho gaya!" : "Link copy karo"}
          </Button>
        </section>

        <section className="mt-14 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
            Achhi PDF ke liye tips
          </h2>
          <p>
            Document ko din ki roshni mein, seedha rakh ke photo lo — chaaron kone photo mein aane
            chahiye. Photo tedhi ho to upar ghumane wale button se seedhi kar lo. Page ka order
            upar-neeche wale button se badal sakte ho. PDF download karke ek baar khol ke zaroor
            dekho ki har page saaf padh sakte ho, phir hi form mein upload karo.
          </p>
          <p>
            Photo aur signature ka sahi size{" "}
            <Link to="/photo-signature-size" className="text-primary hover:underline">
              yahan ready karo
            </Link>
            , kaun si yojana mil sakti hai{" "}
            <Link to="/mera-haq-checker" className="text-primary hover:underline">
              Mera Haq Checker
            </Link>{" "}
            se dekho, aur form ki last date{" "}
            <Link to="/deadline-reminder" className="text-primary hover:underline">
              Deadline Reminder
            </Link>{" "}
            mein save kar lo taaki bhool na jao.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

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

const TITLE = "Document PDF Maker — 100 KB / 200 KB PDF Free | Bharat AI Sathi";
const DESCRIPTION =
  "Make a correctly sized PDF from photos of your documents for government forms — within 100 KB, 200 KB, 500 KB or 1 MB. Free, with no login, and your documents never leave your phone.";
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
    budgetBytes >= 150 * 1024
      ? 1800
      : budgetBytes >= 80 * 1024
        ? 1600
        : budgetBytes >= 40 * 1024
          ? 1300
          : budgetBytes >= 20 * 1024
            ? 1050
            : 850;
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
        return {
          page: { jpeg, width, height },
          bytes: blob.size,
          finalWidth: Math.min(width, height),
        };
      }
    }
  }
  if (!smallest) throw new Error("The photo could not be processed");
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
      setError(`You can keep a maximum of ${MAX_PAGES} pages in one PDF.`);
      return;
    }
    const chosen = Array.from(files).slice(0, room);
    const added: DocItem[] = [];
    for (const file of chosen) {
      const isHeic = /heic|heif/i.test(file.type) || /\.(heic|heif)$/i.test(file.name);
      if (isHeic) {
        setError(
          `"${file.name}" is an iPhone HEIC photo, which does not open in the browser. In your phone Settings, set the Camera format to "Most Compatible" (JPG), or take a screenshot of the photo and select that instead.`,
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
        setError(`"${file.name}" could not be opened. Please select a JPG, PNG or WebP photo.`);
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
      setError("Please select a photo of your document first.");
      return;
    }
    if (!Number.isFinite(targetKb) || targetKb < 20 || targetKb > 10240) {
      setError("Please keep the size between 20 KB and 10240 KB (10 MB).");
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
      if (!pdf) throw new Error("The PDF could not be created");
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
      setError(
        "There was a problem creating the PDF. Please select the photo again and try once more.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 pb-16 pt-12 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Document PDF Maker
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-5xl">
          A PDF of your documents,{" "}
          <span className="text-gradient-tricolor">in the correct KB size</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Aadhaar card, marksheet, certificate — whichever document you have to upload in a form,
          select its photo and make a PDF within 100 KB, 200 KB, 500 KB or 1 MB. Completely free,
          with no login needed.
        </p>
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[oklch(0.66_0.16_155)]/40 bg-[oklch(0.66_0.16_155)]/10 p-4">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[oklch(0.72_0.16_155)]" />
          <p className="text-base font-semibold">
            Your documents never leave your phone.{" "}
            <span className="font-normal text-muted-foreground">
              The PDF is created in your browser; nothing is uploaded to a server. We never ask for
              your Aadhaar number, bank details or OTP. Bharat AI Sathi is not a government website
              — always confirm the size and format in the official notification.
            </span>
          </p>
        </div>

        <section className="glass mt-8 rounded-3xl border border-border/60 p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold">1. Select photos of your documents</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            You can select several photos together (maximum {MAX_PAGES} pages). JPG, PNG or WebP
            will work. iPhone HEIC photos do not open in the browser — use a JPG or a screenshot.
          </p>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
            multiple
            className="hidden"
            onChange={(event) => void addFiles(event.target.files)}
          />
          <Button
            size="lg"
            className="mt-4 w-full text-base sm:w-auto"
            onClick={() => inputRef.current?.click()}
          >
            <ImagePlus className="h-5 w-5" /> Select photos
          </Button>
          {items.length > 0 && (
            <p className="mt-3 text-sm text-muted-foreground">
              {items.length} page(s) selected · original total size {formatBytes(originalTotal)}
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
                          {" "}
                          →{" "}
                          <strong className="text-foreground">
                            {formatBytes(item.resultBytes)}
                          </strong>{" "}
                          in the PDF
                        </>
                      )}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      aria-label="Move up"
                      disabled={index === 0}
                      onClick={() => move(index, -1)}
                    >
                      <ArrowUp className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      aria-label="Move down"
                      disabled={index === items.length - 1}
                      onClick={() => move(index, 1)}
                    >
                      <ArrowDown className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      aria-label="Rotate photo"
                      onClick={() => {
                        setResult(null);
                        setItems((prev) =>
                          prev.map((p) =>
                            p.id === item.id
                              ? {
                                  ...p,
                                  rotation: ((p.rotation + 90) % 360) as DocItem["rotation"],
                                  resultBytes: null,
                                }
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
                      aria-label="Remove"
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

          <h2 className="mt-8 font-display text-xl font-bold">2. Choose the PDF size</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Choose the same limit that is written in your form. The pages will be A4 size.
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
                Within {kb >= 1024 ? "1 MB" : `${kb} KB`}
              </Button>
            ))}
            <Button
              type="button"
              size="lg"
              variant={useCustom ? "default" : "outline"}
              onClick={() => setUseCustom(true)}
            >
              Custom size
            </Button>
          </div>
          {useCustom && (
            <label className="mt-4 block max-w-xs">
              <span className="mb-2 block text-sm font-semibold">Enter the size in KB</span>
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
                placeholder="For example: 300"
                className="w-full rounded-xl border border-border/60 bg-card px-3 py-3 text-base outline-none focus:border-primary/60"
              />
            </label>
          )}

          {budgetWarning === "too-small" && (
            <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/50 bg-amber-500/10 p-3 text-sm font-semibold text-amber-700 dark:text-amber-400">
              <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" />
              At such a small size, the text on {items.length} page(s) may become blurry. If
              possible, choose a bigger size or reduce the number of pages — otherwise there is a
              risk of the form being rejected.
            </p>
          )}
          {budgetWarning === "tight" && (
            <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-700 dark:text-amber-400">
              <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" />
              This size is a little tight — after the PDF is made, zoom in and check that you can
              read the text clearly.
            </p>
          )}

          {error && (
            <p className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-sm font-semibold text-red-600 dark:text-red-400">
              {error}
            </p>
          )}

          <Button
            size="lg"
            className="mt-6 w-full text-base"
            disabled={busy || items.length === 0}
            onClick={() => void generate()}
          >
            <FileText className="h-5 w-5" /> {busy ? "Creating your PDF…" : "Make PDF — Free"}
          </Button>

          {result && (
            <div className="mt-6 rounded-2xl border border-[oklch(0.66_0.16_155)]/40 bg-[oklch(0.66_0.16_155)]/10 p-5 text-center">
              <p className="text-base">
                Your PDF is ready: <strong>{formatBytes(result.bytes)}</strong>
                {result.overTarget ? (
                  <span className="text-red-600 dark:text-red-400">
                    {" "}
                    — this is slightly bigger than the selected size; choose a bigger size and make
                    it again.
                  </span>
                ) : (
                  <> — it is within the selected size.</>
                )}
              </p>
              {result.lowReadability && (
                <p className="mt-2 text-sm font-semibold text-amber-700 dark:text-amber-400">
                  Please note: the text on some pages may be blurry. Download the PDF and check it
                  zoomed in before uploading.
                </p>
              )}
              <Button asChild size="lg" className="mt-4 w-full text-base sm:w-auto">
                <a href={result.url} download={result.filename}>
                  <Download className="h-5 w-5" /> Download PDF
                </a>
              </Button>
            </div>
          )}
        </section>

        <section className="mt-8 flex flex-wrap gap-3">
          <Button
            asChild
            size="lg"
            className="bg-[oklch(0.62_0.17_155)] text-white hover:opacity-90"
          >
            <a
              href={`https://wa.me/?text=${encodeURIComponent(toolShareText())}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Share2 className="h-4 w-4" /> Send to a friend on WhatsApp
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
            <Copy className="h-4 w-4" /> {copied ? "Link copied!" : "Copy link"}
          </Button>
        </section>

        <section className="mt-14 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
            How the Document PDF Maker works
          </h2>
          <p>
            Many online forms in India — government job applications, scholarship forms, college
            admissions and scheme applications — ask you to upload your documents as a PDF within a
            strict size limit, often 100 KB, 200 KB, 500 KB or 1 MB. A single photo taken on a phone
            can easily be 3 to 5 MB, so the upload fails again and again, and students end up paying
            at a cyber café just to shrink a file. This free tool makes a correctly sized PDF
            directly from photos of your documents, right on your phone. You can add up to 20 pages
            in one PDF, arrange them in the right order, rotate a tilted photo, and choose either a
            ready size limit or your own custom size in KB. The PDF is created inside your browser
            itself, so your Aadhaar card, marksheet or certificate never leaves your phone and
            nothing is uploaded to any server.
          </p>
          <h3 className="font-display text-lg font-bold text-foreground">
            How to use it, step by step
          </h3>
          <ol className="list-decimal space-y-2 pl-6">
            <li>
              Keep your documents ready and take clear photos of them in daylight, with all four
              corners visible in the frame.
            </li>
            <li>
              Tap &ldquo;Select photos&rdquo; and choose one or more document photos together — JPG,
              PNG or WebP files will work.
            </li>
            <li>
              Check the page order in the list; use the up and down buttons to rearrange pages, the
              rotate button to straighten a tilted photo, and the remove button to delete a wrong
              photo.
            </li>
            <li>
              Choose the size limit written in your form — for example within 100 KB, 200 KB, 500 KB
              or 1 MB — or enter your own custom size in KB.
            </li>
            <li>
              If a warning says the size is too small or tight for your number of pages, choose a
              bigger limit or reduce the pages so the text stays readable.
            </li>
            <li>
              Tap &ldquo;Make PDF — Free&rdquo;, wait a few seconds, and check the final PDF size
              shown on the screen.
            </li>
            <li>
              Download the PDF, open it once and zoom in to confirm every page is clear, and only
              then upload it in your form.
            </li>
          </ol>
          <p>
            For example, a student in Lucknow applying for a scholarship may need her marksheet,
            income certificate and bank passbook together in one PDF under 200 KB; she can add all
            three photos here and download one combined file. A job aspirant in Jaipur whose form
            allows only 100 KB for a certificate can select the 100 KB limit instead of struggling
            with repeated failed uploads. A farmer in Punjab uploading land documents for a scheme
            can keep up to 20 pages in a single PDF. If you use an iPhone, remember that HEIC photos
            do not open in the browser — set the camera format to &ldquo;Most Compatible&rdquo;
            (JPG) or use a screenshot of the photo.
          </p>
          <p>
            You can also prepare the correct photo and signature size{" "}
            <Link to="/photo-signature-size" className="text-primary hover:underline">
              here
            </Link>
            , check which schemes you may get with the{" "}
            <Link to="/mera-haq-checker" className="text-primary hover:underline">
              Scheme Eligibility Checker
            </Link>
            , and save your form&rsquo;s last date in the{" "}
            <Link to="/deadline-reminder" className="text-primary hover:underline">
              Deadline Reminder
            </Link>{" "}
            so that you do not forget it.
          </p>
          <h3 className="font-display text-lg font-bold text-foreground">
            Frequently asked questions
          </h3>
          <div className="space-y-3">
            {[
              {
                q: "Is this tool free? Are my documents uploaded anywhere?",
                a: "It is completely free and no login is needed. The PDF is created in your own browser, so your documents never leave your phone and nothing is uploaded to a server.",
              },
              {
                q: "How many pages can I put in one PDF?",
                a: "You can add up to 20 pages in a single PDF. You can also change the page order and rotate any photo before creating the file.",
              },
              {
                q: "What if my form asks for a size that is not listed?",
                a: "Choose the custom size option and enter your own limit in KB, between 20 KB and 10240 KB (10 MB). Always confirm the exact size and format in the official notification.",
              },
              {
                q: "The text looks blurry in the PDF. What should I do?",
                a: "A very small size limit with many pages makes the text blurry. Choose a bigger size if your form allows it, reduce the number of pages, and take sharper photos in daylight. Always zoom in and check the downloaded PDF before uploading.",
              },
            ].map((f) => (
              <details key={f.q} className="glass rounded-2xl border border-border/60 p-5">
                <summary className="cursor-pointer list-none text-sm font-semibold text-foreground sm:text-base">
                  {f.q}
                </summary>
                <p className="mt-2 text-sm">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

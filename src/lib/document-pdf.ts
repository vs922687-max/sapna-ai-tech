// Pure logic for the Government Document PDF Maker.
// No browser APIs here: the route component handles canvas/image work and
// passes compressed JPEG bytes in. Everything runs on the user's device.

export const DOCUMENT_PDF_PAGE_URL = "https://www.bharataisathi.com/document-pdf-maker";

export const SIZE_PRESETS_KB = [100, 200, 500, 1024] as const;

/** A4 page size in PDF points. */
export const A4 = { width: 595.28, height: 841.89 } as const;
export const PAGE_MARGIN_PT = 36;

/**
 * Estimated non-image bytes in the generated PDF (catalog, page objects,
 * content streams, xref). Kept generous so the final file stays under the
 * user's target; the route also re-checks the real size after building.
 */
export function estimatePdfOverhead(pageCount: number): number {
  return 900 + pageCount * 550;
}

/**
 * Split the total byte budget across pages, proportional to `weights`
 * (e.g. sqrt of pixel count, so detailed pages get a bit more room).
 * The returned budgets always sum to the available image bytes.
 */
export function allocateBudgets(
  totalBytes: number,
  weights: number[],
): { budgets: number[]; availableBytes: number } {
  const pageCount = weights.length;
  if (pageCount === 0) return { budgets: [], availableBytes: 0 };
  const availableBytes = Math.max(0, totalBytes - estimatePdfOverhead(pageCount));
  const safeWeights = weights.map((w) => (Number.isFinite(w) && w > 0 ? w : 1));
  const weightSum = safeWeights.reduce((a, b) => a + b, 0);
  const budgets = safeWeights.map((w) => Math.floor((availableBytes * w) / weightSum));
  // Hand the rounding remainder to the largest page so the sum is exact.
  const remainder = availableBytes - budgets.reduce((a, b) => a + b, 0);
  if (remainder !== 0) {
    const largest = budgets.indexOf(Math.max(...budgets));
    budgets[largest] += remainder;
  }
  return { budgets, availableBytes };
}

export type BudgetQuality = "ok" | "tight" | "too-small";

/**
 * Rough readability guide: a scanned A4 document page usually stays readable
 * above ~60 KB, gets tight around 30-60 KB, and below ~30 KB text often
 * turns blurry. Used to warn instead of silently producing unreadable PDFs.
 */
export function assessBudget(perPageBytes: number): BudgetQuality {
  if (perPageBytes >= 60 * 1024) return "ok";
  if (perPageBytes >= 30 * 1024) return "tight";
  return "too-small";
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "0 KB";
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function pdfFilename(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `government-documents-${y}-${m}-${d}.pdf`;
}

export interface PdfPageImage {
  /** Compressed JPEG bytes for this page. */
  jpeg: Uint8Array;
  /** Pixel dimensions of the JPEG (after any rotation). */
  width: number;
  height: number;
}

/** Fit an image inside the A4 printable area, preserving aspect ratio. */
export function fitOnA4(imageWidth: number, imageHeight: number) {
  const maxW = A4.width - PAGE_MARGIN_PT * 2;
  const maxH = A4.height - PAGE_MARGIN_PT * 2;
  const scale = Math.min(maxW / imageWidth, maxH / imageHeight);
  const width = imageWidth * scale;
  const height = imageHeight * scale;
  return {
    width,
    height,
    x: (A4.width - width) / 2,
    y: (A4.height - height) / 2,
  };
}

const encoder = new TextEncoder();
const num = (n: number) => Number(n.toFixed(2)).toString();

/**
 * Minimal multi-page PDF writer embedding JPEGs directly (DCTDecode), so
 * the PDF size is essentially the sum of the compressed images plus a small
 * fixed overhead — exactly what size-limited government uploads need.
 */
export function buildPdf(pages: PdfPageImage[]): Uint8Array {
  if (pages.length === 0) throw new Error("At least one page is needed for the PDF");

  // Object ids: 1 = catalog, 2 = pages, then per page: page, content, image.
  const pageObjectId = (i: number) => 3 + i * 3;
  const contentObjectId = (i: number) => 4 + i * 3;
  const imageObjectId = (i: number) => 5 + i * 3;
  const objectCount = 2 + pages.length * 3;

  const chunks: Uint8Array[] = [];
  const offsets: number[] = new Array(objectCount + 1).fill(0);
  let length = 0;
  const push = (data: Uint8Array | string) => {
    const bytes = typeof data === "string" ? encoder.encode(data) : data;
    chunks.push(bytes);
    length += bytes.length;
  };
  const beginObject = (id: number) => {
    offsets[id] = length;
    push(`${id} 0 obj\n`);
  };

  push("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n");

  beginObject(1);
  push("<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

  beginObject(2);
  const kids = pages.map((_, i) => `${pageObjectId(i)} 0 R`).join(" ");
  push(`<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>\nendobj\n`);

  pages.forEach((page, i) => {
    const fit = fitOnA4(page.width, page.height);
    const content = `q ${num(fit.width)} 0 0 ${num(fit.height)} ${num(fit.x)} ${num(fit.y)} cm /Im0 Do Q\n`;

    beginObject(pageObjectId(i));
    push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${num(A4.width)} ${num(A4.height)}] ` +
        `/Resources << /XObject << /Im0 ${imageObjectId(i)} 0 R >> >> ` +
        `/Contents ${contentObjectId(i)} 0 R >>\nendobj\n`,
    );

    beginObject(contentObjectId(i));
    push(`<< /Length ${encoder.encode(content).length} >>\nstream\n${content}endstream\nendobj\n`);

    beginObject(imageObjectId(i));
    push(
      `<< /Type /XObject /Subtype /Image /Width ${page.width} /Height ${page.height} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode ` +
        `/Length ${page.jpeg.length} >>\nstream\n`,
    );
    push(page.jpeg);
    push("\nendstream\nendobj\n");
  });

  const xrefOffset = length;
  push(`xref\n0 ${objectCount + 1}\n`);
  push("0000000000 65535 f \n");
  for (let id = 1; id <= objectCount; id += 1) {
    push(`${String(offsets[id]).padStart(10, "0")} 00000 n \n`);
  }
  push(
    `trailer\n<< /Size ${objectCount + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`,
  );

  const pdf = new Uint8Array(length);
  let position = 0;
  for (const chunk of chunks) {
    pdf.set(chunk, position);
    position += chunk.length;
  }
  return pdf;
}

export function toolShareText(): string {
  return [
    "Need to make a PDF of your documents in the right KB size for a government form?",
    "Try Bharat AI Sathi's free Document PDF Maker — your photos never leave your phone, and no login is needed:",
    DOCUMENT_PDF_PAGE_URL,
  ].join("\n");
}

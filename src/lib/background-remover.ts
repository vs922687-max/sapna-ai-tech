export const BG_PAGE_URL = "https://www.bharataisathi.com/background-remover";
export function bgShareText(): string {
  return `Remove image background free online, no login, photo stays on your device: ${BG_PAGE_URL}`;
}
export function colorDistance(a: readonly number[], b: readonly number[]): number {
  return Math.sqrt((a[0]-b[0])**2 + (a[1]-b[1])**2 + (a[2]-b[2])**2);
}
/** Alpha 0..255 for a pixel given background colour: transparent near bg, opaque far, feathered between. */
export function alphaForDistance(d: number, inner = 28, outer = 90): number {
  if (d <= inner) return 0;
  if (d >= outer) return 255;
  return Math.round(((d - inner) / (outer - inner)) * 255);
}
/**
 * Fallback remover for plain backgrounds: sample corner colours, flood-fill
 * from the edges through pixels close to the background, feather the edge.
 * Pure function over RGBA bytes so it is unit-testable.
 */
export function floodFillRemove(data: Uint8ClampedArray, width: number, height: number, tolerance = 42): Uint8ClampedArray {
  const out = new Uint8ClampedArray(data);
  const corners = [0, width - 1, (height - 1) * width, height * width - 1].map((i) => [data[i*4], data[i*4+1], data[i*4+2]]);
  const bg = [0,1,2].map((c) => corners.reduce((sum, p) => sum + p[c], 0) / corners.length);
  const seen = new Uint8Array(width * height);
  // Seed from every border pixel (not just corners) so backgrounds that
  // touch any edge are reached even when corners are shadowed/uneven.
  const queue: number[] = [];
  for (let x = 0; x < width; x++) queue.push(x, (height - 1) * width + x);
  for (let y = 0; y < height; y++) queue.push(y * width, y * width + width - 1);
  const near = (i: number) => colorDistance([data[i*4], data[i*4+1], data[i*4+2]], bg) <= tolerance;
  while (queue.length) {
    const i = queue.pop()!;
    if (seen[i] || !near(i)) continue;
    seen[i] = 1;
    out[i*4+3] = 0;
    const x = i % width, y = Math.floor(i / width);
    if (x > 0) queue.push(i - 1);
    if (x < width - 1) queue.push(i + 1);
    if (y > 0) queue.push(i - width);
    if (y < height - 1) queue.push(i + width);
  }
  // Feather: pixels next to transparent area get distance-based alpha.
  for (let i = 0; i < width * height; i++) {
    if (seen[i]) continue;
    const x = i % width, y = Math.floor(i / width);
    const touches = (x>0 && seen[i-1]) || (x<width-1 && seen[i+1]) || (y>0 && seen[i-width]) || (y<height-1 && seen[i+width]);
    if (touches) {
      const d = colorDistance([data[i*4], data[i*4+1], data[i*4+2]], bg);
      out[i*4+3] = Math.min(out[i*4+3], alphaForDistance(d, tolerance, tolerance + 70));
    }
  }
  return out;
}
/**
 * Gentle alpha curve. The old aggressive stretch (kill <28, linear to 225)
 * cut light-coloured subject parts the model was unsure about — e.g. a
 * pale phone cover in the hand vanished, leaving only its outline — and
 * thinned hair edges. Now only near-zero halo is killed and mid alpha is
 * boosted (gamma < 1), so unsure subject pixels become solid instead of
 * disappearing, while real background (alpha ~0) stays transparent.
 */
export function cleanAlpha(data: Uint8ClampedArray): Uint8ClampedArray {
  const out = new Uint8ClampedArray(data);
  for (let i = 3; i < out.length; i += 4) {
    const a = out[i];
    if (a < 12) out[i] = 0;
    else if (a > 240) out[i] = 255;
    else out[i] = Math.round(255 * Math.pow(a / 255, 0.6));
  }
  return out;
}
/**
 * Full mask refinement over RGBA bytes:
 * 1. gentle alpha curve (above),
 * 2. fill enclosed holes — low-alpha pockets fully surrounded by subject
 *    (phone interior, gaps inside clothing) become opaque; background
 *    reachable from the border is untouched,
 * 3. grow the mask by 1px then feather, recovering edge pixels the model
 *    shaved off (hair strands, phone outline) without a hard halo.
 */
export function refineAlpha(data: Uint8ClampedArray, width: number, height: number): Uint8ClampedArray {
  const out = cleanAlpha(data);
  const n = width * height;
  const alpha = new Float32Array(n);
  for (let i = 0; i < n; i++) alpha[i] = out[i * 4 + 3];
  // Hole fill: flood from border through weak alpha (<128).
  const seen = new Uint8Array(n);
  const queue: number[] = [];
  for (let x = 0; x < width; x++) queue.push(x, (height - 1) * width + x);
  for (let y = 0; y < height; y++) queue.push(y * width, y * width + width - 1);
  while (queue.length) {
    const i = queue.pop()!;
    if (seen[i] || alpha[i] >= 128) continue;
    seen[i] = 1;
    const x = i % width, y = Math.floor(i / width);
    if (x > 0) queue.push(i - 1);
    if (x < width - 1) queue.push(i + 1);
    if (y > 0) queue.push(i - width);
    if (y < height - 1) queue.push(i + width);
  }
  // Only unsure pixels (>12) fill: a true background pocket enclosed by an
  // arm/torso has alpha ~0 and must stay transparent.
  for (let i = 0; i < n; i++) if (!seen[i] && alpha[i] > 12 && alpha[i] < 128) alpha[i] = 255;
  // Dilate 1px (max of neighbours), then 3x3 feather.
  const grown = new Float32Array(n);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const i = y * width + x;
    let m = alpha[i];
    if (x > 0) m = Math.max(m, alpha[i - 1]);
    if (x < width - 1) m = Math.max(m, alpha[i + 1]);
    if (y > 0) m = Math.max(m, alpha[i - width]);
    if (y < height - 1) m = Math.max(m, alpha[i + width]);
    grown[i] = alpha[i] > 12 ? m : alpha[i]; // grow only unsure edge pixels, not clear background
  }
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const i = y * width + x;
    let sum = 0, count = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
      sum += grown[ny * width + nx]; count++;
    }
    // Keep solid subject solid; feather only the edge band.
    out[i * 4 + 3] = alpha[i] >= 200 ? 255 : alpha[i] <= 12 ? 0 : Math.round(sum / count);
  }
  return out;
}
/** Pick model: quality first. The fp16 model keeps subject parts (phone in
 *  hand, hair) that the smaller quint8 model drops, so try fp16 first even
 *  on phones — the caller retries with quint8 if it fails/OOMs. Only
 *  save-data or very low memory starts with quint8. */
export function pickModel(opts: { mobile: boolean; deviceMemory?: number; saveData?: boolean }): "isnet_fp16" | "isnet_quint8" {
  if (opts.saveData) return "isnet_quint8";
  if (opts.deviceMemory !== undefined && opts.deviceMemory <= 2) return "isnet_quint8";
  return "isnet_fp16";
}
/** Longest side we feed the model. The mask is computed at 1024px anyway,
 *  so huge phone photos only waste memory and crash tabs. */
export function fitSize(width: number, height: number, maxSide: number): { width: number; height: number } {
  const scale = Math.min(1, maxSide / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}
export function outputFilename(name: string, ext: "png" | "jpg"): string {
  const base = name.replace(/\.[^.]+$/, "").replace(/[^\w-]+/g, "-").replace(/^-+|-+$/g, "") || "image";
  return `${base}-no-background.${ext}`;
}

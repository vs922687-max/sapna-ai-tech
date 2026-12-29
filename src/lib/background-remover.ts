export const BG_PAGE_URL = "https://bharataisathi.com/background-remover";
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
 * Clean the AI mask edges: kill faint background halo (alpha < 28),
 * solidify the subject (alpha > 225), and stretch the in-between band
 * so hair/edge detail stays but looks crisp instead of washed out.
 */
export function cleanAlpha(data: Uint8ClampedArray): Uint8ClampedArray {
  const out = new Uint8ClampedArray(data);
  for (let i = 3; i < out.length; i += 4) {
    const a = out[i];
    if (a < 28) out[i] = 0;
    else if (a > 225) out[i] = 255;
    else out[i] = Math.round(((a - 28) / (225 - 28)) * 255);
  }
  return out;
}
/** Pick model by device strength: phones/low-RAM get the ~44MB quint8 model
 *  (the ~88MB fp16 model often fails/OOMs on phones, dropping users to the
 *  weak plain-colour fallback); stronger devices get fp16 for finer edges. */
export function pickModel(opts: { mobile: boolean; deviceMemory?: number; saveData?: boolean }): "isnet_fp16" | "isnet_quint8" {
  if (opts.saveData) return "isnet_quint8";
  if (opts.mobile) return "isnet_quint8";
  if (opts.deviceMemory !== undefined && opts.deviceMemory <= 4) return "isnet_quint8";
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

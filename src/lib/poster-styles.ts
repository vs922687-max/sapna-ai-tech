export type PosterLook = "original" | "streetwear" | "premium";
export type PosterStyleFields = { heading: string; name: string; price: string; shop: string; phone: string; ribbon: string; action: string; removeBackground: boolean };
export const EMPTY_STYLE_FIELDS: PosterStyleFields = { heading: "", name: "", price: "", shop: "", phone: "", ribbon: "", action: "", removeBackground: false };
export type StyledPosterContent = { heading: string; name: string; price: string; shop: string; phone: string; ribbon: string; action: string; lines?: string[] };
export function styleContent(base: StyledPosterContent, fields: PosterStyleFields): StyledPosterContent {
  return { ...base, ...Object.fromEntries(Object.entries(fields).filter(([key, value]) => key !== "removeBackground" && typeof value === "string" && value.trim()).map(([key, value]) => [key, (value as string).trim()])) };
}

// Flood-fill only edge-connected, near-solid backgrounds; never erases enclosed clothing.
export function removePlainBackground(data: Uint8ClampedArray, width: number, height: number) {
  const total = width * height, visited = new Uint8Array(total), queue = new Int32Array(total);
  const corners = [0, width - 1, total - width, total - 1];
  for (const corner of corners) {
    const offset = corner * 4;
    if ((data[offset + 3] ?? 0) < 240) continue;
    const r = data[offset] ?? 0, g = data[offset + 1] ?? 0, b = data[offset + 2] ?? 0;
    let head = 0, tail = 0;
    const add = (pixel: number) => {
      if (visited[pixel]) return;
      const o = pixel * 4;
      if (Math.max(Math.abs((data[o] ?? 0) - r), Math.abs((data[o + 1] ?? 0) - g), Math.abs((data[o + 2] ?? 0) - b)) > 38) return;
      visited[pixel] = 1; data[o + 3] = 0; queue[tail++] = pixel;
    };
    add(corner);
    while (head < tail) {
      const p = queue[head++] ?? 0;
      if (p % width > 0) add(p - 1); if (p % width < width - 1) add(p + 1);
      if (p >= width) add(p - width); if (p < total - width) add(p + width);
    }
  }
}
const cutouts = new WeakMap<HTMLImageElement, HTMLCanvasElement>();
function subjectImage(image: HTMLImageElement, remove: boolean): CanvasImageSource {
  if (!remove) return image;
  const cached = cutouts.get(image); if (cached) return cached;
  const canvas = document.createElement("canvas"), ratio = Math.min(1, 1200 / Math.max(image.width, image.height));
  canvas.width = Math.max(1, Math.round(image.width * ratio)); canvas.height = Math.max(1, Math.round(image.height * ratio));
  const ctx = canvas.getContext("2d", { willReadFrequently: true }); if (!ctx) return image;
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
  removePlainBackground(pixels.data, canvas.width, canvas.height); ctx.putImageData(pixels, 0, 0); cutouts.set(image, canvas); return canvas;
}

export function drawStyledPoster(canvas: HTMLCanvasElement, look: Exclude<PosterLook, "original">, content: StyledPosterContent, image: HTMLImageElement | null, height = 1080, watermark = true, removeBackground = false) {
  canvas.width = 1080; canvas.height = height;
  const ctx = canvas.getContext("2d"); if (!ctx) return;
  const gold = look === "premium", accent = gold ? "#f5cd73" : "#fff000", ink = "#090c1c";
  // Normalized artwork expands vertically without stretching the photo or typography.
  const h = height, footer = h - 132, stretch = h / 1080;
  const gradient = ctx.createLinearGradient(0, 0, 1080, h);
  if (gold) { gradient.addColorStop(0, "#080909"); gradient.addColorStop(.55, "#20201b"); gradient.addColorStop(1, "#030404"); }
  else { gradient.addColorStop(0, "#420a43"); gradient.addColorStop(.32, "#d90076"); gradient.addColorStop(.65, "#ff7024"); gradient.addColorStop(1, "#ffc91c"); }
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, 1080, h);
  // Seeded marks keep previews and exports identical.
  let seed = 73; const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  if (gold) {
    for (let i = 0; i < 38; i++) {
      ctx.beginPath(); let x = random() * 1250 - 80, y = random() * h;
      ctx.moveTo(x, y); for (let j = 0; j < 9; j++) { x += random() * 120 - 30; y += random() * 150 - 50; ctx.lineTo(x, y); }
      ctx.strokeStyle = i % 3 ? "#b9974930" : "#f1d38b65"; ctx.lineWidth = i % 3 ? 2 : 4; ctx.stroke();
    }
    ctx.strokeStyle = "#d8ad5d"; ctx.lineWidth = 4; ctx.strokeRect(24, 24, 1032, h - 48);
    ctx.save(); ctx.translate(770, footer / 2); ctx.rotate(Math.PI / 4); ctx.strokeRect(-265, -265, 530, 530); ctx.restore();
    for (let i = 0; i < 160; i++) {
      const x = random() * 1080, y = random() * footer, r = random() * 3;
      ctx.fillStyle = "#ffdf93"; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      if (i % 20 === 0) { ctx.strokeStyle = "#ffe7ac"; ctx.beginPath(); ctx.moveTo(x - 12, y); ctx.lineTo(x + 12, y); ctx.moveTo(x, y - 12); ctx.lineTo(x, y + 12); ctx.stroke(); }
    }
  } else {
    for (let i = 0; i < 32; i++) {
      const x = random() * 1300 - 200, y = random() * footer;
      ctx.strokeStyle = ["#fff00077", "#ff2aa6aa", "#ff9b1555"][i % 3] ?? accent; ctx.lineWidth = 4 + random() * 24;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 400, y - 410); ctx.stroke();
    }
    for (let i = 0; i < 380; i++) { ctx.fillStyle = i % 2 ? "#30032466" : "#fff00055"; ctx.beginPath(); ctx.arc(random() * 1080, random() * footer, random() * 5, 0, Math.PI * 2); ctx.fill(); }
  }
  function text(value: string, x: number, y: number, size: number, color: string, width: number, family = "Inter, sans-serif", align: CanvasTextAlign = "left", weight = 900) {
    if (!ctx) return;
    ctx.font = `${weight} ${size}px ${family}`;
    while (ctx.measureText(value).width > width && size > 18) { size -= 2; ctx.font = `${weight} ${size}px ${family}`; }
    ctx.textAlign = align; ctx.textBaseline = "middle"; ctx.fillStyle = color; ctx.fillText(value, x, y, width);
  }
  // Subject has no photo box; transparent pixels produce a true silhouette glow.
  if (image && !content.lines?.length) {
    const source = subjectImage(image, removeBackground), iw = source instanceof HTMLCanvasElement ? source.width : image.width, ih = source instanceof HTMLCanvasElement ? source.height : image.height;
    const scale = Math.min(730 / iw, (footer - 60) / ih), w = iw * scale, photoHeight = ih * scale;
    const x = 1080 - w + 55, y = footer - photoHeight;
    ctx.save(); ctx.shadowColor = gold ? "#ffdc80" : "#ffffff"; ctx.shadowBlur = gold ? 30 : 16;
    // Alpha mask expansion gives an outline rather than a rectangular frame.
    const mask = document.createElement("canvas"); mask.width = Math.ceil(w + 24); mask.height = Math.ceil(photoHeight + 24);
    const mc = mask.getContext("2d");
    if (mc) { mc.drawImage(source, 12, 12, w, photoHeight); mc.globalCompositeOperation = "source-in"; mc.fillStyle = gold ? "#ffe0a0" : "#ffffff"; mc.fillRect(0, 0, mask.width, mask.height);
      for (const [dx, dy] of [[-5, 0], [5, 0], [0, -5], [0, 5]]) ctx.drawImage(mask, x - 12 + (dx ?? 0), y - 12 + (dy ?? 0)); }
    ctx.drawImage(source, x, y, w, photoHeight); ctx.restore();
  }
  const leftWidth = content.lines?.length ? 930 : 570;
  text(gold ? "◆  EXCLUSIVE COLLECTION  ◆" : "FRESH LOOK. BOLD STYLE.", 50, 48, 19, accent, 520, "Inter, sans-serif", "left", 600);
  const words = content.heading.trim().split(/\s+/), split = words.length > 1 ? Math.ceil(words.length / 2) : words.length;
  const headingLines = [words.slice(0, split).join(" "), words.slice(split).join(" ")].filter(Boolean);
  headingLines.forEach((line, i) => {
    const y = (140 + i * 115) * Math.min(stretch, 1.4);
    if (!gold) { text(line, 59, y + 9, 116, "#32102b", leftWidth, "Impact, sans-serif"); ctx.save(); ctx.shadowColor = "#fff000"; ctx.shadowBlur = 5; text(line, 50, y, 116, "#ffffff", leftWidth, "Impact, sans-serif"); ctx.restore(); }
    else text(line, 50, y, 102, accent, leftWidth, "Georgia, serif", "left", 700);
  });
  const nameY = (headingLines.length > 1 ? 345 : 250) * Math.min(stretch, 1.4);
  if (!gold) { ctx.save(); ctx.translate(42, nameY); ctx.rotate(-.045); ctx.fillStyle = "#240d32ee"; for (let i = 0; i < 9; i++) ctx.fillRect(random() * 22, -47 + i * 12, leftWidth - random() * 30, 16); text(content.name, 10, 0, 78, accent, leftWidth - 25, "Impact, sans-serif"); ctx.restore(); }
  else { text(content.name, 50, nameY, 70, "#fffdf5", leftWidth); ctx.fillStyle = accent; ctx.fillRect(50, nameY + 48, leftWidth - 50, 4); }
  if (content.lines?.length) {
    const start = nameY + 100, available = footer - start - 125, lines = content.lines.slice(0, 10);
    ctx.fillStyle = gold ? "#080909dd" : "#240d32dd"; ctx.fillRect(42, start - 35, 996, available + 75);
    lines.forEach((line, i) => text(line, 65, start + i * Math.min(90, available / Math.max(1, lines.length)), 36, i % 2 ? "#ffffff" : accent, 950, "Inter, sans-serif", "left", 600));
  } else {
    const cy = Math.min(footer - 210, nameY + (gold ? 245 : 220) * Math.min(stretch, 1.7)), cx = 245, radius = 155;
    if (content.price) {
      ctx.save(); ctx.shadowColor = gold ? "#f2cc72" : "#ffec00"; ctx.shadowBlur = 22;
      if (!gold) { ctx.beginPath(); for (let i = 0; i < 64; i++) { const a = i * Math.PI / 32, r = i % 2 ? radius : radius + 18; ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } ctx.closePath(); ctx.fillStyle = accent; ctx.fill(); }
      else { ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.fillStyle = "#10110d"; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = accent; ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, radius - 13, 0, Math.PI * 2); ctx.lineWidth = 2; ctx.stroke(); }
      ctx.restore(); text("ONLY", cx, cy - 65, 35, gold ? accent : ink, 250, "Inter, sans-serif", "center");
      text(/^₹|%|OFF/i.test(content.price) || /%|OFF/i.test(content.price) ? content.price : `₹${content.price}`, cx, cy + 7, 82, gold ? accent : "#a60912", 275, "Impact, sans-serif", "center");
      text(gold ? "★  ★  ★" : "BEST DEAL", cx, cy + 83, 24, gold ? accent : ink, 240, "Inter, sans-serif", "center");
    }
    if (content.ribbon) { const ry = footer - 115; ctx.fillStyle = gold ? accent : "#d40a24"; ctx.beginPath(); ctx.moveTo(48, ry - 30); ctx.lineTo(510, ry - 30); ctx.lineTo(490, ry); ctx.lineTo(510, ry + 30); ctx.lineTo(48, ry + 30); ctx.lineTo(68, ry); ctx.closePath(); ctx.fill(); text(content.ribbon, 280, ry, 30, gold ? ink : "#ffffff", 405, "Inter, sans-serif", "center"); }
  }
  ctx.fillStyle = "#070d1d"; ctx.fillRect(0, footer, 1080, 132); ctx.strokeStyle = accent; ctx.lineWidth = 3; ctx.strokeRect(25, footer + 15, 1030, 100);
  const button = ctx.createLinearGradient(45, footer, 300, h); button.addColorStop(0, gold ? "#fff0af" : accent); button.addColorStop(1, gold ? "#c89435" : "#ffc800");
  ctx.fillStyle = button; ctx.beginPath(); ctx.roundRect(45, footer + 33, 255, 64, 18); ctx.fill();
  text(content.action || "Shop Now", 172, footer + 66, 32, ink, 225, gold ? "Georgia, serif" : "Inter, sans-serif", "center");
  text(content.shop, 330, footer + 50, 29, gold ? accent : "#ffffff", 700, gold ? "Georgia, serif" : "Inter, sans-serif", "left", 600);
  text(content.phone, 330, footer + 89, 25, gold ? accent : "#ffffff", 700, "Inter, sans-serif", "left", 500);
  if (watermark) { ctx.save(); ctx.translate(540, h / 2); ctx.rotate(-Math.PI / 5.3); ctx.font = "800 46px Inter, sans-serif"; ctx.textAlign = "center"; ctx.fillStyle = "#ffffff30"; for (let y = -h; y <= h; y += 270) ctx.fillText("BharatAISathi.com", 0, y); ctx.restore(); }
}

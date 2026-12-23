// Modern Poster Studio: client-side canvas renderer (no AI credits, photo stays on device).
export type ModernSize = "post" | "status" | "story" | "a4";
export const MODERN_SIZES: { id: ModernSize; label: string; width: number; height: number }[] = [
  { id: "post", label: "Instagram Post · 1080×1080", width: 1080, height: 1080 },
  { id: "status", label: "WhatsApp Status · 1080×1920", width: 1080, height: 1920 },
  { id: "story", label: "Story / Reel Cover · 1080×1920", width: 1080, height: 1920 },
  { id: "a4", label: "A4 Print · 1240×1754", width: 1240, height: 1754 },
];
export function modernDimensions(size: ModernSize) {
  const found = MODERN_SIZES.find((s) => s.id === size) ?? MODERN_SIZES[0];
  return { width: found.width, height: found.height };
}

export type ModernTemplate = { id: string; label: string; badge: string; headline: string; subtext: string };
export const MODERN_TEMPLATES: ModernTemplate[] = [
  { id: "festival", label: "🎉 Festival Wishes", badge: "FESTIVAL SPECIAL", headline: "Happy Diwali!", subtext: "Aap sab ko dil se shubhkamnayein" },
  { id: "offer", label: "🏪 Shop Offer", badge: "SPECIAL OFFER", headline: "Flat 50% OFF", subtext: "Sabhi items par bhari chhoot — sirf kuch din!" },
  { id: "sale", label: "🔥 Mega Sale", badge: "LIMITED TIME", headline: "MEGA SALE", subtext: "Jaldi karo, stock khatam hone wala hai" },
  { id: "birthday", label: "🎂 Birthday", badge: "HAPPY BIRTHDAY", headline: "Janamdin Mubarak!", subtext: "Khushiyon bhara har pal ho" },
  { id: "quote", label: "💬 Quote / Motivation", badge: "AAJ KA VICHAR", headline: "Mehnat hi safalta ki chaabi hai", subtext: "Roz thoda aage badho" },
  { id: "business", label: "💼 Business / Opening", badge: "GRAND OPENING", headline: "Ab Aapke Shehar Mein!", subtext: "Nayi dukaan khul gayi hai — zaroor aayein" },
];

export type ModernTheme = { id: string; label: string; colors: [string, string, string]; accent: string; text: string };
export const MODERN_THEMES: ModernTheme[] = [
  { id: "royal", label: "Royal Maroon", colors: ["#240913", "#74151c", "#ff6b00"], accent: "#ffd166", text: "#fffaf0" },
  { id: "ocean", label: "Ocean Blue", colors: ["#04121f", "#0b3b5e", "#0e7c86"], accent: "#7ee8fa", text: "#f2fbff" },
  { id: "emerald", label: "Emerald", colors: ["#04150f", "#0b4f3a", "#12a150"], accent: "#ffe08a", text: "#f4fff8" },
  { id: "purple", label: "Purple Night", colors: ["#120826", "#3b1470", "#8b2fc9"], accent: "#ffb3e2", text: "#fdf4ff" },
  { id: "sunset", label: "Sunset", colors: ["#2b0a1e", "#a4133c", "#ff8500"], accent: "#ffe5b4", text: "#fff7ed" },
  { id: "gold", label: "Black Gold", colors: ["#0a0a0a", "#1c1c1c", "#3d2e07"], accent: "#f7c65a", text: "#fffbeb" },
  { id: "rose", label: "Rose Pink", colors: ["#2a0a18", "#8e2150", "#e75480"], accent: "#ffe3ee", text: "#fff5f8" },
  { id: "sky", label: "Fresh Sky", colors: ["#062a3a", "#0e6e8c", "#35b6ac"], accent: "#fff3b0", text: "#f0fdff" },
];

export type ModernPosterOptions = {
  headline: string; subtext: string; badge: string; shopName: string; phone: string;
  theme: ModernTheme; fontFamily: string; fontWeight: number; headlineScale: number;
  photoZoom: number; photoX: number; photoY: number; // offsets -50..50 (%)
};

export function wrapLines(measure: (t: string) => number, text: string, maxWidth: number, maxLines = 3): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (measure(next) <= maxWidth || !line) line = next;
    else { lines.push(line); line = word; if (lines.length === maxLines) break; }
  }
  if (line && lines.length < maxLines) lines.push(line);
  if (lines.length === maxLines) {
    // ellipsis if text was truncated
    const used = lines.join(" ").split(/\s+/).length;
    if (used < words.length) lines[maxLines - 1] = `${lines[maxLines - 1].replace(/…$/, "")}…`;
  }
  return lines;
}

export function posterFileName(shopName: string, templateId: string, size: ModernSize, ext: string) {
  const base = (shopName.trim() || "poster").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase() || "poster";
  return `${base}-${templateId}-${size}.${ext}`;
}

export function drawModernPoster(canvas: HTMLCanvasElement, size: ModernSize, o: ModernPosterOptions, image: HTMLImageElement | null, watermark: boolean) {
  const { width: W, height: H } = modernDimensions(size);
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const t = o.theme;
  const u = W / 1080; // unit scale
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, t.colors[0]); bg.addColorStop(0.55, t.colors[1]); bg.addColorStop(1, t.colors[2]);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  // Decor: soft glows + rings + frame
  for (const [x, y, r] of [[W * 0.92, H * 0.06, W * 0.42], [W * 0.05, H * 0.96, W * 0.38]] as const) {
    const glow = ctx.createRadialGradient(x, y, 0, x, y, r);
    glow.addColorStop(0, `${t.accent}44`); glow.addColorStop(1, `${t.accent}00`);
    ctx.fillStyle = glow; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  ctx.strokeStyle = `${t.accent}66`; ctx.lineWidth = 3 * u;
  ctx.strokeRect(34 * u, 34 * u, W - 68 * u, H - 68 * u);
  ctx.strokeStyle = `${t.accent}33`; ctx.lineWidth = 2 * u;
  for (const r of [150, 210, 270]) { ctx.beginPath(); ctx.arc(W * 0.94, H * 0.05, r * u, 0, Math.PI * 2); ctx.stroke(); }

  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  const cx = W / 2;
  let y = H * (H > W ? 0.09 : 0.11);

  // Badge pill
  const badge = (o.badge.trim() || "SPECIAL").toUpperCase();
  ctx.font = `700 ${30 * u}px Inter, sans-serif`;
  const badgeW = Math.min(ctx.measureText(badge).width + 64 * u, W - 160 * u);
  ctx.fillStyle = t.accent;
  ctx.beginPath(); ctx.roundRect(cx - badgeW / 2, y - 30 * u, badgeW, 60 * u, 30 * u); ctx.fill();
  ctx.fillStyle = t.colors[0];
  ctx.fillText(badge, cx, y + 2 * u, badgeW - 40 * u);
  y += 78 * u;

  // Headline (wrapped, auto-fit)
  const headline = o.headline.trim() || "Aapka Headline";
  let hSize = 104 * u * o.headlineScale;
  let lines: string[] = [];
  while (hSize > 34 * u) {
    ctx.font = `${o.fontWeight} ${hSize}px "${o.fontFamily}", Inter, sans-serif`;
    lines = wrapLines((s) => ctx.measureText(s).width, headline, W - 170 * u, 3);
    if (lines.every((l) => ctx.measureText(l).width <= W - 170 * u)) break;
    hSize -= 6 * u;
  }
  ctx.font = `${o.fontWeight} ${hSize}px "${o.fontFamily}", Inter, sans-serif`;
  ctx.fillStyle = t.text;
  ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 22 * u;
  for (const line of lines) { y += hSize * 0.62; ctx.fillText(line, cx, y); y += hSize * 0.5; }
  ctx.shadowBlur = 0;

  // Divider
  y += 26 * u;
  ctx.fillStyle = t.accent; ctx.fillRect(cx - 90 * u, y, 180 * u, 6 * u);
  y += 44 * u;

  // Subtext
  const sub = o.subtext.trim();
  if (sub) {
    ctx.font = `500 ${40 * u}px Inter, sans-serif`;
    ctx.fillStyle = `${t.text}E6`;
    for (const line of wrapLines((s) => ctx.measureText(s).width, sub, W - 220 * u, 2)) {
      y += 28 * u; ctx.fillText(line, cx, y); y += 28 * u;
    }
    y += 18 * u;
  }

  // Photo area fills remaining space above footer
  const footerH = 210 * u;
  const photoTop = y + 10 * u;
  const photoH = H - footerH - photoTop;
  if (photoH > 160 * u) {
    const pw = W - 220 * u;
    const px = cx - pw / 2;
    ctx.save();
    ctx.beginPath(); ctx.roundRect(px, photoTop, pw, photoH, 36 * u); ctx.clip();
    ctx.fillStyle = "rgba(0,0,0,.28)"; ctx.fillRect(px, photoTop, pw, photoH);
    if (image) {
      const scale = Math.max(pw / image.width, photoH / image.height) * o.photoZoom;
      const iw = image.width * scale, ih = image.height * scale;
      const dx = px + (pw - iw) / 2 + (o.photoX / 100) * pw;
      const dy = photoTop + (photoH - ih) / 2 + (o.photoY / 100) * photoH;
      ctx.drawImage(image, dx, dy, iw, ih);
    } else {
      ctx.fillStyle = `${t.accent}CC`;
      ctx.font = `600 ${34 * u}px Inter, sans-serif`;
      ctx.fillText("APNI PHOTO / LOGO YAHAN AAYEGI", cx, photoTop + photoH / 2, pw - 60 * u);
    }
    ctx.restore();
    ctx.strokeStyle = t.accent; ctx.lineWidth = 5 * u;
    ctx.beginPath(); ctx.roundRect(px, photoTop, pw, photoH, 36 * u); ctx.stroke();
  }

  // Footer: shop name + phone pill
  const shop = (o.shopName.trim() || "AAPKI DUKAAN KA NAAM").toUpperCase();
  let sSize = 62 * u;
  while (sSize > 30 * u) {
    ctx.font = `800 ${sSize}px "${o.fontFamily}", Inter, sans-serif`;
    if (ctx.measureText(shop).width <= W - 180 * u) break;
    sSize -= 4 * u;
  }
  ctx.font = `800 ${sSize}px "${o.fontFamily}", Inter, sans-serif`;
  ctx.fillStyle = t.text;
  ctx.fillText(shop, cx, H - 140 * u);
  const phone = o.phone.trim() ? `WhatsApp: ${o.phone.trim()}` : "Bharat AI Sathi se banaya gaya";
  ctx.font = `600 ${34 * u}px Inter, sans-serif`;
  const phoneW = Math.min(ctx.measureText(phone).width + 72 * u, W - 160 * u);
  ctx.fillStyle = "rgba(0,0,0,.35)";
  ctx.beginPath(); ctx.roundRect(cx - phoneW / 2, H - 102 * u, phoneW, 62 * u, 31 * u); ctx.fill();
  ctx.strokeStyle = `${t.accent}88`; ctx.lineWidth = 2 * u; ctx.stroke();
  ctx.fillStyle = t.accent;
  ctx.fillText(phone, cx, H - 69 * u, phoneW - 44 * u);

  if (watermark) {
    ctx.save(); ctx.translate(cx, H / 2); ctx.rotate(-Math.PI / 5.3);
    ctx.font = `800 ${54 * u}px Inter, sans-serif`;
    ctx.fillStyle = "rgba(255,255,255,.20)";
    for (let wy = -H / 2; wy <= H / 2; wy += 220 * u) ctx.fillText("BharatAISathi.com", 0, wy);
    ctx.restore();
  }
}

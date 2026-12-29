// Thumbnail Maker — sizes, ready templates and pure helpers.
// Everything runs in the visitor's browser; no photo ever leaves the device.

export interface ThumbSize {
  id: string;
  label: string;
  hint: string;
  w: number;
  h: number;
}

export const THUMB_SIZES: ThumbSize[] = [
  { id: "youtube", label: "YouTube Thumbnail", hint: "1280 × 720", w: 1280, h: 720 },
  { id: "reel", label: "Reel / Shorts Cover", hint: "1080 × 1920", w: 1080, h: 1920 },
  { id: "facebook", label: "Facebook Post", hint: "1200 × 630", w: 1200, h: 630 },
];

export type StickerKind = "arrow" | "circle" | "star" | "emoji";

export interface ThumbTextSpec {
  text: string;
  color: string;
  /** font size as a fraction of canvas height */
  size: number;
  /** centre position as fractions of width/height */
  x: number;
  y: number;
}

export interface ThumbTemplate {
  id: string;
  name: string;
  category: string;
  bg1: string;
  bg2: string;
  /** decorative accent shape drawn behind the text */
  accent: "burst" | "slash" | "circle" | "band" | "none";
  accentColor: string;
  texts: ThumbTextSpec[];
  sticker: {
    kind: StickerKind;
    emoji?: string;
    color: string;
    x: number;
    y: number;
    size: number;
  } | null;
}

export const TEMPLATE_CATEGORIES = [
  "Sab",
  "Horror",
  "Vlog",
  "Gaming",
  "News",
  "Motivation",
  "Comedy",
  "Tech",
  "Food",
  "Travel",
  "Study",
] as const;

const t = (
  id: string,
  name: string,
  category: string,
  bg1: string,
  bg2: string,
  accent: ThumbTemplate["accent"],
  accentColor: string,
  texts: ThumbTextSpec[],
  sticker: ThumbTemplate["sticker"],
): ThumbTemplate => ({ id, name, category, bg1, bg2, accent, accentColor, texts, sticker });

export const THUMB_TEMPLATES: ThumbTemplate[] = [
  // Horror
  t(
    "horror-raat",
    "Raat Wali Kahani",
    "Horror",
    "#0a0a12",
    "#3b0a1e",
    "circle",
    "#7f1d2d",
    [
      { text: "रात 3 बजे", color: "#ffffff", size: 0.2, x: 0.38, y: 0.36 },
      { text: "मत खोलना!", color: "#ff2d2d", size: 0.24, x: 0.38, y: 0.62 },
    ],
    { kind: "emoji", emoji: "😱", color: "#ffffff", x: 0.82, y: 0.3, size: 0.22 },
  ),
  t(
    "horror-haveli",
    "Purani Haveli",
    "Horror",
    "#101408",
    "#2e3d12",
    "slash",
    "#a3e635",
    [
      { text: "PURANI HAVELI", color: "#d9f99d", size: 0.17, x: 0.5, y: 0.34 },
      { text: "अंदर क्या था?", color: "#ffffff", size: 0.2, x: 0.5, y: 0.6 },
    ],
    { kind: "circle", color: "#ff2d2d", x: 0.85, y: 0.72, size: 0.2 },
  ),
  t(
    "horror-sach",
    "Sach Kahani",
    "Horror",
    "#1a0505",
    "#000000",
    "band",
    "#dc2626",
    [
      { text: "सच्ची कहानी", color: "#fbbf24", size: 0.16, x: 0.5, y: 0.3 },
      { text: "AKELI MAT DEKHNA", color: "#ffffff", size: 0.15, x: 0.5, y: 0.58 },
    ],
    { kind: "emoji", emoji: "👀", color: "#ffffff", x: 0.5, y: 0.82, size: 0.18 },
  ),
  // Vlog
  t(
    "vlog-daily",
    "Daily Vlog",
    "Vlog",
    "#f59e0b",
    "#ef4444",
    "burst",
    "#fde68a",
    [
      { text: "AAJ KA DIN", color: "#ffffff", size: 0.2, x: 0.36, y: 0.38 },
      { text: "FULL MASTI!", color: "#fff7ed", size: 0.18, x: 0.36, y: 0.63 },
    ],
    { kind: "arrow", color: "#ffffff", x: 0.8, y: 0.68, size: 0.24 },
  ),
  t(
    "vlog-family",
    "Family Vlog",
    "Vlog",
    "#0ea5e9",
    "#6366f1",
    "circle",
    "#bae6fd",
    [
      { text: "FAMILY TIME", color: "#ffffff", size: 0.19, x: 0.5, y: 0.36 },
      { text: "घर पर धमाल", color: "#fef08a", size: 0.19, x: 0.5, y: 0.62 },
    ],
    { kind: "emoji", emoji: "❤️", color: "#ffffff", x: 0.86, y: 0.24, size: 0.16 },
  ),
  t(
    "vlog-challenge",
    "24 Ghante Challenge",
    "Vlog",
    "#7c3aed",
    "#db2777",
    "slash",
    "#facc15",
    [
      { text: "24 GHANTE", color: "#facc15", size: 0.22, x: 0.4, y: 0.36 },
      { text: "CHALLENGE!", color: "#ffffff", size: 0.2, x: 0.4, y: 0.62 },
    ],
    { kind: "star", color: "#facc15", x: 0.84, y: 0.3, size: 0.2 },
  ),
  // Gaming
  t(
    "game-pro",
    "Pro Gamer",
    "Gaming",
    "#111827",
    "#065f46",
    "slash",
    "#34d399",
    [
      { text: "PRO GAMEPLAY", color: "#34d399", size: 0.17, x: 0.42, y: 0.36 },
      { text: "BOOYAH!", color: "#ffffff", size: 0.24, x: 0.42, y: 0.63 },
    ],
    { kind: "emoji", emoji: "🎮", color: "#ffffff", x: 0.84, y: 0.3, size: 0.2 },
  ),
  t(
    "game-headshot",
    "Headshot King",
    "Gaming",
    "#450a0a",
    "#7f1d1d",
    "burst",
    "#f97316",
    [
      { text: "HEADSHOT", color: "#ffffff", size: 0.23, x: 0.42, y: 0.38 },
      { text: "KING 👑", color: "#fbbf24", size: 0.2, x: 0.42, y: 0.64 },
    ],
    { kind: "circle", color: "#fbbf24", x: 0.83, y: 0.68, size: 0.2 },
  ),
  t(
    "game-live",
    "Live Stream",
    "Gaming",
    "#1e1b4b",
    "#6d28d9",
    "band",
    "#ef4444",
    [
      { text: "🔴 LIVE", color: "#ffffff", size: 0.2, x: 0.36, y: 0.36 },
      { text: "AA JAO SAB!", color: "#c4b5fd", size: 0.17, x: 0.36, y: 0.62 },
    ],
    { kind: "arrow", color: "#ef4444", x: 0.8, y: 0.66, size: 0.22 },
  ),
  // News
  t(
    "news-breaking",
    "Breaking News",
    "News",
    "#7f1d1d",
    "#dc2626",
    "band",
    "#ffffff",
    [
      { text: "BREAKING NEWS", color: "#ffffff", size: 0.16, x: 0.5, y: 0.32 },
      { text: "बड़ी खबर!", color: "#fef08a", size: 0.24, x: 0.5, y: 0.6 },
    ],
    { kind: "emoji", emoji: "🚨", color: "#ffffff", x: 0.88, y: 0.22, size: 0.15 },
  ),
  t(
    "news-yojana",
    "Sarkari Yojana",
    "News",
    "#14532d",
    "#16a34a",
    "circle",
    "#bbf7d0",
    [
      { text: "नई योजना", color: "#ffffff", size: 0.22, x: 0.38, y: 0.36 },
      { text: "₹5000 MILEGA?", color: "#fef08a", size: 0.17, x: 0.38, y: 0.63 },
    ],
    { kind: "emoji", emoji: "💰", color: "#ffffff", x: 0.83, y: 0.32, size: 0.2 },
  ),
  t(
    "news-update",
    "Naya Update",
    "News",
    "#0c4a6e",
    "#0284c7",
    "slash",
    "#facc15",
    [
      { text: "NAYA UPDATE", color: "#ffffff", size: 0.19, x: 0.42, y: 0.38 },
      { text: "सब बदल गया!", color: "#bae6fd", size: 0.19, x: 0.42, y: 0.64 },
    ],
    { kind: "arrow", color: "#facc15", x: 0.82, y: 0.66, size: 0.22 },
  ),
  // Motivation
  t(
    "mot-subah",
    "Subah 5 Baje",
    "Motivation",
    "#78350f",
    "#f59e0b",
    "circle",
    "#fef3c7",
    [
      { text: "सुबह 5 बजे", color: "#ffffff", size: 0.2, x: 0.4, y: 0.36 },
      { text: "UTHO AUR JEETO", color: "#451a03", size: 0.16, x: 0.4, y: 0.63 },
    ],
    { kind: "emoji", emoji: "🔥", color: "#ffffff", x: 0.84, y: 0.3, size: 0.2 },
  ),
  t(
    "mot-haar",
    "Haar Mat Mano",
    "Motivation",
    "#111111",
    "#374151",
    "slash",
    "#facc15",
    [
      { text: "HAAR MAT", color: "#ffffff", size: 0.22, x: 0.4, y: 0.36 },
      { text: "MANO!", color: "#facc15", size: 0.24, x: 0.4, y: 0.63 },
    ],
    { kind: "star", color: "#facc15", x: 0.84, y: 0.32, size: 0.2 },
  ),
  t(
    "mot-paisa",
    "Paisa Kamana",
    "Motivation",
    "#052e16",
    "#15803d",
    "burst",
    "#fde68a",
    [
      { text: "PAISA KAMANA", color: "#ffffff", size: 0.18, x: 0.42, y: 0.36 },
      { text: "सही तरीका", color: "#bbf7d0", size: 0.2, x: 0.42, y: 0.63 },
    ],
    { kind: "emoji", emoji: "💸", color: "#ffffff", x: 0.85, y: 0.68, size: 0.19 },
  ),
  // Comedy
  t(
    "com-hansi",
    "Hansi Rokna Mushkil",
    "Comedy",
    "#facc15",
    "#f97316",
    "burst",
    "#ffffff",
    [
      { text: "हंसी रोकना", color: "#7c2d12", size: 0.2, x: 0.4, y: 0.36 },
      { text: "MUSHKIL HAI!", color: "#ffffff", size: 0.19, x: 0.4, y: 0.63 },
    ],
    { kind: "emoji", emoji: "😂", color: "#ffffff", x: 0.84, y: 0.3, size: 0.22 },
  ),
  t(
    "com-pagal",
    "Pagal Dost",
    "Comedy",
    "#db2777",
    "#7c3aed",
    "circle",
    "#fbcfe8",
    [
      { text: "PAGAL DOST", color: "#ffffff", size: 0.21, x: 0.42, y: 0.38 },
      { text: "END TAK DEKHO", color: "#fef08a", size: 0.16, x: 0.42, y: 0.64 },
    ],
    { kind: "arrow", color: "#ffffff", x: 0.82, y: 0.68, size: 0.22 },
  ),
  // Tech
  t(
    "tech-mobile",
    "Mobile Review",
    "Tech",
    "#0f172a",
    "#1d4ed8",
    "slash",
    "#38bdf8",
    [
      { text: "YEH MOBILE?", color: "#ffffff", size: 0.19, x: 0.4, y: 0.36 },
      { text: "सच जानो!", color: "#38bdf8", size: 0.21, x: 0.4, y: 0.63 },
    ],
    { kind: "emoji", emoji: "📱", color: "#ffffff", x: 0.84, y: 0.32, size: 0.2 },
  ),
  t(
    "tech-ai",
    "AI Tools",
    "Tech",
    "#2e1065",
    "#0ea5e9",
    "circle",
    "#a5f3fc",
    [
      { text: "FREE AI TOOLS", color: "#ffffff", size: 0.18, x: 0.44, y: 0.36 },
      { text: "सबको हैरान कर देगा", color: "#a5f3fc", size: 0.16, x: 0.44, y: 0.63 },
    ],
    { kind: "star", color: "#facc15", x: 0.86, y: 0.68, size: 0.18 },
  ),
  t(
    "tech-trick",
    "Mobile Trick",
    "Tech",
    "#831843",
    "#e11d48",
    "band",
    "#fda4af",
    [
      { text: "MOBILE TRICK", color: "#ffffff", size: 0.19, x: 0.42, y: 0.36 },
      { text: "कोई नहीं बताएगा", color: "#ffe4e6", size: 0.17, x: 0.42, y: 0.63 },
    ],
    { kind: "circle", color: "#facc15", x: 0.84, y: 0.68, size: 0.19 },
  ),
  // Food
  t(
    "food-dhaba",
    "Dhaba Style",
    "Food",
    "#7c2d12",
    "#ea580c",
    "burst",
    "#fed7aa",
    [
      { text: "ढाबा स्टाइल", color: "#ffffff", size: 0.2, x: 0.4, y: 0.36 },
      { text: "SIRF 10 MINUT", color: "#fef08a", size: 0.17, x: 0.4, y: 0.63 },
    ],
    { kind: "emoji", emoji: "🍗", color: "#ffffff", x: 0.84, y: 0.3, size: 0.2 },
  ),
  t(
    "food-mithaas",
    "Mithaas Recipe",
    "Food",
    "#831843",
    "#f472b6",
    "circle",
    "#fce7f3",
    [
      { text: "घर की मिठाई", color: "#ffffff", size: 0.19, x: 0.42, y: 0.36 },
      { text: "BAZAAR JAISI!", color: "#fef08a", size: 0.17, x: 0.42, y: 0.63 },
    ],
    { kind: "emoji", emoji: "🍰", color: "#ffffff", x: 0.85, y: 0.68, size: 0.19 },
  ),
  // Travel
  t(
    "travel-pahad",
    "Pahad Yatra",
    "Travel",
    "#164e63",
    "#0891b2",
    "circle",
    "#a5f3fc",
    [
      { text: "पहाड़ों की सैर", color: "#ffffff", size: 0.19, x: 0.42, y: 0.36 },
      { text: "SWARG JAISA!", color: "#fef08a", size: 0.18, x: 0.42, y: 0.63 },
    ],
    { kind: "emoji", emoji: "🏔️", color: "#ffffff", x: 0.85, y: 0.3, size: 0.2 },
  ),
  t(
    "travel-sasta",
    "Sasta Safar",
    "Travel",
    "#14532d",
    "#65a30d",
    "slash",
    "#facc15",
    [
      { text: "SASTA SAFAR", color: "#ffffff", size: 0.2, x: 0.42, y: 0.36 },
      { text: "₹999 MEIN!", color: "#facc15", size: 0.2, x: 0.42, y: 0.63 },
    ],
    { kind: "arrow", color: "#ffffff", x: 0.83, y: 0.67, size: 0.22 },
  ),
  // Study
  t(
    "study-exam",
    "Exam Tips",
    "Study",
    "#1e3a8a",
    "#3b82f6",
    "band",
    "#facc15",
    [
      { text: "EXAM TIPS", color: "#ffffff", size: 0.21, x: 0.42, y: 0.36 },
      { text: "TOPPER KA SECRET", color: "#fef08a", size: 0.16, x: 0.42, y: 0.63 },
    ],
    { kind: "emoji", emoji: "📚", color: "#ffffff", x: 0.85, y: 0.3, size: 0.19 },
  ),
  t(
    "study-english",
    "English Seekho",
    "Study",
    "#581c87",
    "#a855f7",
    "circle",
    "#e9d5ff",
    [
      { text: "ENGLISH SEEKHO", color: "#ffffff", size: 0.18, x: 0.44, y: 0.36 },
      { text: "30 दिन में!", color: "#f0abfc", size: 0.2, x: 0.44, y: 0.63 },
    ],
    { kind: "star", color: "#facc15", x: 0.86, y: 0.68, size: 0.18 },
  ),
];

export function templatesForCategory(category: string): ThumbTemplate[] {
  if (category === "Sab") return THUMB_TEMPLATES;
  return THUMB_TEMPLATES.filter((tpl) => tpl.category === category);
}

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/**
 * Shrink a font size until the widest line fits maxWidth.
 * `measure` returns the rendered width of a line at a given px size.
 */
export function fitFontSize(
  lines: string[],
  wantedPx: number,
  maxWidth: number,
  measure: (line: string, px: number) => number,
): number {
  let px = wantedPx;
  for (let i = 0; i < 40 && px > 10; i++) {
    const widest = Math.max(0, ...lines.map((line) => measure(line, px)));
    if (widest <= maxWidth) break;
    px *= Math.max(0.5, maxWidth / widest) * 0.98;
  }
  return Math.max(10, Math.round(px));
}

export function downloadName(size: ThumbSize, format: "png" | "jpg"): string {
  return `thumbnail-${size.id}-${size.w}x${size.h}.${format}`;
}

import { drawStyledPoster, styleContent, EMPTY_STYLE_FIELDS, type PosterLook, type PosterStyleFields, type StyledPosterContent } from "./poster-styles";
export const SHOP_POSTER_TYPES = [
  { id: "sale", label: "Sale / Discount" },
  { id: "opening", label: "Grand Opening" },
  { id: "menu", label: "Menu / Rate List" },
  { id: "wishes", label: "Birthday / Anniversary" },
  { id: "arrival", label: "New Product / New Arrival" },
] as const;

export type ShopPosterType = (typeof SHOP_POSTER_TYPES)[number]["id"];
export type PosterSize = "square" | "story";
export type MenuItem = { name: string; price: string };
export type ShopPosterDetails = {
  shopName: string; whatsapp: string; offer: string; startDate: string; endDate: string;
  eventDate: string; eventTime: string; address: string; invitation: string;
  menuTitle: string; items: MenuItem[]; occasion: string; personName: string;
  message: string; productName: string; productPrice: string; productDescription: string;
};

export function posterDimensions(size: PosterSize) {
  return { width: 1080, height: size === "story" ? 1920 : 1080 };
}

export function posterDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  return match ? `${match[3]}/${match[2]}/${match[1]}` : value;
}

export function validateShopPoster(type: ShopPosterType, details: ShopPosterDetails): string | null {
  if (!details.shopName.trim()) return "Please enter the shop or sender name.";
  if (type === "sale") {
    if (!details.offer.trim()) return "Please enter the discount or offer.";
    if (details.startDate && details.endDate && details.endDate < details.startDate) return "The offer end date cannot be before the start date.";
  }
  if (type === "menu" && (!details.items.length || details.items.some((item) => !item.name.trim() || !item.price.trim()))) return "Please enter a name and price for every menu item.";
  if (type === "wishes" && !details.personName.trim()) return "Please enter a name for the birthday or anniversary poster.";
  if (type === "arrival" && (!details.productName.trim() || !details.productPrice.trim())) return "Please enter the product name and price.";
  return null;
}

export function drawShopPoster(canvas: HTMLCanvasElement, type: ShopPosterType, size: PosterSize, d: ShopPosterDetails, image: HTMLImageElement | null, look: PosterLook = "original", fields: PosterStyleFields = EMPTY_STYLE_FIELDS) {
  const { width, height } = posterDimensions(size);
  canvas.width = width; canvas.height = height;
  if (look !== "original") {
    const base: StyledPosterContent = {
      heading: { sale: "MEGA SALE", opening: "GRAND OPENING", menu: d.menuTitle || "MENU / RATE LIST", wishes: d.occasion === "Anniversary" ? "HAPPY ANNIVERSARY" : "HAPPY BIRTHDAY", arrival: "NEW ARRIVAL" }[type],
      name: type === "arrival" ? d.productName || "PRODUCT KA NAAM" : type === "wishes" ? d.personName || "AAPKA NAAM" : d.shopName || "AAPKI DUKAAN",
      price: type === "sale" ? d.offer : type === "arrival" ? d.productPrice : "",
      shop: d.shopName || "AAPKI DUKAAN", phone: d.whatsapp,
      ribbon: look === "premium" ? "LIMITED EDITION" : "LIMITED STOCK", action: type === "wishes" ? "Best Wishes" : type === "opening" ? "Join Us" : "Shop Now",
    };
    if (type === "menu") base.lines = d.items.map((item) => `${item.name || "Item ka naam"}  —  ₹${item.price || "—"}`);
    if (type === "opening") { base.lines = [d.invitation, [posterDate(d.eventDate), d.eventTime].filter(Boolean).join(" • "), d.address].filter(Boolean); }
    if (type === "wishes") base.ribbon = [posterDate(d.eventDate), d.message].filter(Boolean).join(" • ");
    if (type === "sale" && (d.startDate || d.endDate)) base.ribbon = [posterDate(d.startDate), posterDate(d.endDate)].filter(Boolean).join(" — ");
    drawStyledPoster(canvas, look, styleContent(base, fields), image, height, true, fields.removeBackground); return;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const story = size === "story";
  const top = story ? 240 : 0;
  const center = height / 2;
  const palettes: Record<ShopPosterType, [string, string, string]> = {
    sale: ["#29100a", "#8b260b", "#ffcc66"], opening: ["#071f1b", "#155544", "#f5cd7e"],
    menu: ["#17120f", "#352619", "#ffbc73"], wishes: ["#201039", "#613267", "#f5b7d8"],
    arrival: ["#081b2a", "#164363", "#79e4ed"],
  };
  const [dark, light, accent] = palettes[type];
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, dark); bg.addColorStop(1, light);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = `${accent}55`; ctx.lineWidth = 3; ctx.strokeRect(36, 36, 1008, height - 72);
  ctx.fillStyle = `${accent}12`;
  ctx.beginPath(); ctx.arc(1020, 90, 300, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(30, height - 90, 300, 0, Math.PI * 2); ctx.fill();
  function text(value: string, x: number, y: number, fontSize: number, color = "#fff8ee", maxWidth = 900, align: CanvasTextAlign = "center") {
    if (!ctx) return;
    let font = fontSize;
    ctx.textAlign = align; ctx.textBaseline = "middle";
    do { ctx.font = `700 ${font}px Inter, sans-serif`; if (ctx.measureText(value).width <= maxWidth) break; font -= 2; } while (font > 18);
    ctx.fillStyle = color; ctx.fillText(value, x, y, maxWidth);
  }
  function photo(x: number, y: number, w: number, h: number, round = false) {
    if (!ctx) return;
    ctx.save(); ctx.beginPath();
    if (round) ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
    else ctx.roundRect(x, y, w, h, 28);
    ctx.fillStyle = `${accent}22`; ctx.fill(); ctx.clip();
    if (image) {
      const scale = type === "arrival" ? Math.min(w / image.width, h / image.height) : Math.max(w / image.width, h / image.height);
      const iw = image.width * scale, ih = image.height * scale;
      ctx.drawImage(image, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
    } else text(type === "arrival" ? "PRODUCT PHOTO" : "AAPKI PHOTO / LOGO", x + w / 2, y + h / 2, 32, accent, w - 40);
    ctx.restore(); ctx.strokeStyle = accent; ctx.lineWidth = 6; ctx.stroke();
  }
  text(d.shopName.trim() || "AAPKI DUKAAN", 540, 100 + top, 54, accent);
  if (type === "sale") {
    text("MEGA SALE", 540, 190 + top, 90);
    ctx.save(); ctx.translate(540, center - 40);
    ctx.beginPath();
    for (let i = 0; i < 40; i++) { const angle = i * Math.PI / 20, radius = i % 2 ? 260 : 290; ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius); }
    ctx.closePath(); ctx.fillStyle = accent; ctx.fill(); ctx.restore();
    text(d.offer || "FLAT 50% OFF", 540, center - 40, 88, dark, 490);
    text("LIMITED TIME OFFER", 540, center + 300, 40, accent);
    text([posterDate(d.startDate), posterDate(d.endDate)].filter(Boolean).join("  —  ") || "Offer ki dates chunein", 540, center + 370, 32);
    if (image) photo(80, 70 + top, 90, 90, true);
  } else if (type === "opening") {
    text("GRAND", 540, 245 + top, 92); text("OPENING", 540, 345 + top, 110, accent);
    if (image) photo(405, center - 145, 270, 270, true);
    else { text("UDGHATAN", 540, center - 40, 70, accent); }
    ctx.fillStyle = accent; ctx.fillRect(70, center + 170, 940, 90);
    ctx.fillStyle = light;
    for (const x of [70, 1010]) { ctx.beginPath(); ctx.moveTo(x, center + 170); ctx.lineTo(x + (x === 70 ? 40 : -40), center + 215); ctx.lineTo(x, center + 260); ctx.fill(); }
    text(d.invitation || "Aap sab saadar aamantrit hain", 540, center + 215, 38, dark, 820);
    text([posterDate(d.eventDate), d.eventTime].filter(Boolean).join(" • "), 540, center + 325, 38);
    text(d.address || "Dukaan ka pata", 540, center + 395, 30, accent);
  } else if (type === "menu") {
    text(d.menuTitle || "MENU / RATE LIST", 540, 230 + top, 76);
    ctx.fillStyle = `${accent}15`; ctx.beginPath(); ctx.roundRect(85, 310 + top, 910, story ? 1050 : 550, 24); ctx.fill();
    const rows = d.items.slice(0, 8), rowHeight = story ? 120 : 62;
    rows.forEach((item, i) => {
      const y = 355 + top + i * rowHeight;
      text(item.name || "Item ka naam", 125, y, story ? 40 : 32, "#fff8ee", 610, "left");
      text(item.price ? `₹${item.price}` : "₹—", 945, y, story ? 40 : 32, accent, 180, "right");
      ctx.strokeStyle = `${accent}33`; ctx.beginPath(); ctx.moveTo(125, y + rowHeight * .42); ctx.lineTo(945, y + rowHeight * .42); ctx.stroke();
    });
  } else if (type === "wishes") {
    for (let i = 0; i < 28; i++) { ctx.fillStyle = `${accent}55`; ctx.beginPath(); ctx.arc(80 + (i * 233) % 920, 180 + (i * 151) % (height - 360), 5 + i % 8, 0, Math.PI * 2); ctx.fill(); }
    text(d.occasion === "Anniversary" ? "HAPPY ANNIVERSARY" : "HAPPY BIRTHDAY", 540, 230 + top, 76, accent);
    photo(320, center - 230, 440, 440, true);
    text(d.personName || "AAPKA NAAM", 540, center + 285, 70);
    text(posterDate(d.eventDate), 540, center + 355, 34, accent);
    text(d.message || "Khushiyon bhara har pal ho!", 540, center + 420, 30);
  } else {
    text("NEW ARRIVAL", 540, 235 + top, 88, accent);
    photo(240, center - 265, 600, 470);
    ctx.fillStyle = accent; ctx.beginPath(); ctx.roundRect(660, center + 130, 300, 95, 18); ctx.fill();
    text(d.productPrice ? `₹${d.productPrice}` : "₹ PRICE", 810, center + 178, 52, dark, 260);
    text(d.productName || "PRODUCT KA NAAM", 540, center + 305, 64);
    text(d.productDescription || "Ab hamari dukaan par uplabdh", 540, center + 385, 32, accent);
  }
  text(d.whatsapp ? `WhatsApp: ${d.whatsapp}` : "Made with Bharat AI Sathi", 540, height - 70, 30, accent);
  ctx.save(); ctx.translate(540, center); ctx.rotate(-Math.PI / 5.3);
  ctx.font = "800 52px Inter, sans-serif"; ctx.textAlign = "center"; ctx.fillStyle = "rgba(255,255,255,.20)";
  for (let y = -height / 2; y <= height / 2; y += 220) ctx.fillText("BharatAISathi.com", 0, y);
  ctx.restore();
}
import { useEffect, useRef, useState } from "react";
import { Download, ImagePlus, Plus, Sparkles, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PosterPaymentDialog } from "@/components/poster-payment-dialog";
import { posterPaymentReceiptUrl } from "@/lib/poster-payment";
import { drawShopPoster, SHOP_POSTER_TYPES, validateShopPoster, type PosterSize, type ShopPosterDetails, type ShopPosterType } from "@/lib/shop-posters";

import { PosterStyleControls } from "@/components/poster-style-controls";
import { EMPTY_STYLE_FIELDS, type PosterLook } from "@/lib/poster-styles";

const INITIAL: ShopPosterDetails = {
  shopName: "", whatsapp: "", offer: "Flat 50% OFF", startDate: "", endDate: "", eventDate: "", eventTime: "",
  address: "", invitation: "Aap sab saadar aamantrit hain", menuTitle: "Menu / Rate List",
  items: [{ name: "", price: "" }], occasion: "Birthday", personName: "", message: "Khushiyon bhara har pal ho!",
  productName: "", productPrice: "", productDescription: "Ab hamari dukaan par uplabdh",
};

export function ShopPosterMaker() {
  const [look, setLook] = useState<PosterLook>("original");
  const [styleFields, setStyleFields] = useState(EMPTY_STYLE_FIELDS);
  const [type, setType] = useState<ShopPosterType>("sale");
  const [size, setSize] = useState<PosterSize>("square");
  const [details, setDetails] = useState<ShopPosterDetails>(INITIAL);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const uploadVersion = useRef(0);
  const label = SHOP_POSTER_TYPES.find((item) => item.id === type)?.label ?? "Shop Poster";

  useEffect(() => {
    if (canvasRef.current) { drawShopPoster(canvasRef.current, type, size, details, image, look, styleFields); setReady(true); }
  }, [type, size, details, image, look, styleFields]);
  useEffect(() => () => { if (imageUrl) URL.revokeObjectURL(imageUrl); }, [imageUrl]);
  useEffect(() => () => { uploadVersion.current += 1; }, []);

  function field(key: Exclude<keyof ShopPosterDetails, "items">, title: string, inputType = "text", maxLength = 65) {
    return <label className="block"><span className="mb-1.5 block text-sm font-medium">{title}</span>
      <Input type={inputType} value={details[key]} maxLength={maxLength} onChange={(e) => setDetails((old) => ({ ...old, [key]: e.target.value }))} className="h-11" /></label>;
  }
  function valid() { const error = validateShopPoster(type, details); if (error) { toast.error(error); return false; } return true; }
  function download() {
    if (!valid() || !canvasRef.current) return;
    canvasRef.current.toBlob((blob) => {
      if (!blob) { toast.error("The poster could not be downloaded. Please try again."); return; }
      const url = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = url; a.download = `${type}-${size}-poster.png`; document.body.appendChild(a); a.click(); a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
      toast.success("Free poster downloaded!");
    }, "image/png");
  }
  function upload(file: File | undefined) {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 10 * 1024 * 1024) { toast.error("Please choose a JPG, PNG or WebP photo up to 10MB."); return; }
    const version = ++uploadVersion.current, url = URL.createObjectURL(file), next = new Image();
    next.onload = () => { if (version !== uploadVersion.current) { URL.revokeObjectURL(url); return; } setImage(next); setImageUrl(url); };
    next.onerror = () => { URL.revokeObjectURL(url); if (version === uploadVersion.current) toast.error("The photo could not be loaded."); };
    next.src = url;
  }
  return <>
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(280px,380px)_minmax(0,1fr)]">
      <section className="glass-strong min-w-0 space-y-5 rounded-xl border border-poster/30 p-5 sm:p-6">
        <h2 className="font-display text-lg font-bold text-poster">Shop & Celebration Poster Details</h2>
        <label className="block"><span className="mb-1.5 block text-sm font-medium">Poster Type</span>
          <select value={type} onChange={(e) => setType(e.target.value as ShopPosterType)} className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm">
            {SHOP_POSTER_TYPES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select></label>
        <PosterStyleControls look={look} onLook={setLook} fields={styleFields} onFields={setStyleFields} />
        <fieldset><legend className="mb-2 text-sm font-medium">Poster Size</legend><div className="grid grid-cols-2 gap-2">
          <Button variant={size === "square" ? "default" : "outline"} aria-pressed={size === "square"} onClick={() => setSize("square")} className="h-auto min-h-12 whitespace-normal">Square · Instagram Post</Button>
          <Button variant={size === "story" ? "default" : "outline"} aria-pressed={size === "story"} onClick={() => setSize("story")} className="h-auto min-h-12 whitespace-normal">Story · WhatsApp Status</Button>
        </div></fieldset>
        {field("shopName", type === "wishes" ? "Sender / Shop Name *" : "Shop Name *")}
        {field("whatsapp", "WhatsApp Number", "tel", 16)}
        {type === "sale" && <>{field("offer", "Discount / Offer *", "text", 35)}{field("startDate", "Offer Start Date", "date")}{field("endDate", "Offer End Date", "date")}</>}
        {type === "opening" && <>{field("eventDate", "Opening Date", "date")}{field("eventTime", "Opening Time", "time")}{field("address", "Shop Address", "text", 90)}{field("invitation", "Invitation Message", "text", 90)}</>}
        {type === "menu" && <>
          {field("menuTitle", "Menu Heading")}
          <fieldset className="space-y-3"><legend className="mb-2 text-sm font-medium">Menu Items (max 8)</legend>
            {details.items.map((item, index) => <div key={index} className="grid grid-cols-[minmax(0,1fr)_80px_32px] items-center gap-2">
              <Input aria-label={`Item ${index + 1} name`} placeholder="Item name" value={item.name} maxLength={45} onChange={(e) => setDetails((old) => ({ ...old, items: old.items.map((row, i) => i === index ? { ...row, name: e.target.value } : row) }))} />
              <Input aria-label={`Item ${index + 1} price`} placeholder="₹ Price" value={item.price} maxLength={8} inputMode="decimal" onChange={(e) => setDetails((old) => ({ ...old, items: old.items.map((row, i) => i === index ? { ...row, price: e.target.value } : row) }))} />
              <Button size="icon" variant="ghost" aria-label={`Remove item ${index + 1}`} disabled={details.items.length === 1} onClick={() => setDetails((old) => ({ ...old, items: old.items.filter((_, i) => i !== index) }))}><X className="h-4 w-4" /></Button>
            </div>)}
          </fieldset>
          <Button variant="outline" disabled={details.items.length >= 8} onClick={() => setDetails((old) => ({ ...old, items: [...old.items, { name: "", price: "" }] }))}><Plus /> Add Menu Item</Button>
        </>}
        {type === "wishes" && <>
          <label className="block"><span className="mb-1.5 block text-sm font-medium">Occasion</span><select value={details.occasion} onChange={(e) => setDetails((old) => ({ ...old, occasion: e.target.value }))} className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"><option>Birthday</option><option>Anniversary</option></select></label>
          {field("personName", "Person / Couple Name *")}{field("eventDate", "Celebration Date", "date")}{field("message", "Wishes Message", "text", 100)}
        </>}
        {type === "arrival" && <>{field("productName", "Product Name *")}{field("productPrice", "Product Price (₹) *", "text", 10)}{field("productDescription", "Product Description", "text", 100)}</>}
        {type !== "menu" && <div className="rounded-lg border border-dashed border-poster/40 p-4">
          <label className="block text-sm font-medium"><ImagePlus className="mb-2 h-6 w-6 text-poster" />{type === "arrival" ? "Product Photo" : type === "wishes" ? "Person / Couple Photo" : "Shop Logo / Photo"}
            <Input type="file" accept="image/jpeg,image/png,image/webp" className="mt-2 h-auto min-h-11 text-xs" onChange={(e) => upload(e.target.files?.[0])} /></label>
          <p className="mt-2 text-xs text-muted-foreground">JPG, PNG, WebP · max 10MB · Your photo stays on your device</p>
          {imageUrl && <div className="mt-3 flex items-center gap-3"><img src={imageUrl} alt="Selected poster photo" width={72} height={72} className="size-18 rounded-md object-cover" /><Button variant="outline" size="sm" onClick={() => { uploadVersion.current += 1; setImage(null); setImageUrl(""); }}>Remove Photo</Button></div>}
        </div>}
        <Button className="h-12 w-full bg-poster text-poster-foreground hover:bg-poster/90" onClick={() => { if (valid()) toast.success("Your poster is ready!"); }}>✨ Create AI Poster</Button>
        <p className="text-center text-xs text-muted-foreground">Free canvas generation · No AI credits needed</p>
      </section>
      <section className="min-w-0">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 className="font-display font-bold">{label} Preview</h2><span className="text-xs text-muted-foreground">1080 × {size === "square" ? "1080" : "1920"} px</span></div>
        <div className="rounded-xl border border-poster/30 bg-card/50 p-2 sm:p-4"><canvas ref={canvasRef} data-testid="shop-poster-preview" data-ready={ready} data-style={look} aria-label={`Live ${size} ${label} poster preview`} className="mx-auto block h-auto w-full max-w-[620px] rounded-lg" /></div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Button variant="outline" size="lg" className="h-auto min-h-12 whitespace-normal" onClick={download}><Download /> Free Download (With Watermark)</Button>
          <Button size="lg" className="h-auto min-h-12 whitespace-normal bg-poster text-poster-foreground hover:bg-poster/90" onClick={() => { if (valid()) setPaymentOpen(true); }}><Sparkles /> Order HD Poster (No Watermark) - ₹29</Button>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">The preview updates as you change the details. The free download includes a watermark. HD orders use QR payment with manual receipt review.</p>
      </section>
    </div>
    <PosterPaymentDialog open={paymentOpen} onOpenChange={setPaymentOpen} posterLabel={label} receiptUrl={posterPaymentReceiptUrl(details.shopName, `${label} (${size})`)} onReceiptClick={() => {}} />
  </>;
}
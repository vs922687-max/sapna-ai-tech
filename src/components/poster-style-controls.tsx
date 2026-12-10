import { Input } from "@/components/ui/input";
import type { PosterLook, PosterStyleFields } from "@/lib/poster-styles";

export function PosterStyleControls({ look, onLook, fields, onFields, overrides = false }: { look: PosterLook; onLook: (look: PosterLook) => void; fields: PosterStyleFields; onFields: (fields: PosterStyleFields) => void; overrides?: boolean }) {
  return <fieldset className="space-y-3 rounded-lg border border-poster/30 p-3">
    <legend className="px-1 text-sm font-semibold text-poster">Poster Design Style</legend>
    <label className="block text-sm font-medium">Design Style<select value={look} onChange={(e) => onLook(e.target.value as PosterLook)} className="mt-1.5 h-11 w-full rounded-md border border-input bg-background px-3 text-sm"><option value="original">Original Styles</option><option value="streetwear">Streetwear · Magenta & Orange</option><option value="premium">Black & Gold Premium</option></select></label>
    {look !== "original" && <>
      <p className="text-xs text-muted-foreground">Sample-inspired design · Text aapke details se aayega. Khaali optional field mein type ka default rahega.</p>
      {([...["heading", "ribbon", "action"], ...(overrides ? ["name", "price", "shop", "phone"] : [])] as Array<keyof Omit<PosterStyleFields, "removeBackground">>).map((key) => <label key={key} className="block text-sm font-medium">{{ heading: "Poster Heading (optional)", ribbon: "Ribbon Text (optional)", action: "Button Text (optional)", name: "Product / Display Name (optional)", price: "Price / Badge Text (optional)", shop: "Shop Name (optional)", phone: "Phone Number (optional)" }[key]}<Input className="mt-1.5" value={fields[key]} maxLength={key === "price" ? 25 : 65} onChange={(e) => onFields({ ...fields, [key]: e.target.value })} /></label>)}
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={fields.removeBackground} onChange={(e) => onFields({ ...fields, removeBackground: e.target.checked })} />Remove plain photo background</label>
      <p className="text-xs text-muted-foreground">Best cut-out: transparent PNG upload karein. Plain-background removal simple solid backgrounds ke liye hai; complex photo ko automatically cut nahi karta.</p>
    </>}
  </fieldset>;
}

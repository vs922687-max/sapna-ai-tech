import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Download, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";

const TITLE = "Photo & Signature Size Tool — SSC, IBPS, UPSC Form Ke Liye | Bharat AI Sathi";
const DESCRIPTION =
  "Form ke liye photo aur signature sahi pixel aur KB size mein free ready karo — SSC, IBPS, SBI, RRB, UPSC, NEET, PAN, passport. Photo aapke phone se bahar nahi jaati, sab browser mein hota hai.";
const PAGE_URL = "https://www.bharataisathi.com/photo-signature-size";

export const Route = createFileRoute("/photo-signature-size")({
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
  component: PhotoSizePage,
});

type Preset = {
  id: string;
  label: string;
  photo: { w: number; h: number; minKb: number; maxKb: number };
  sign: { w: number; h: number; minKb: number; maxKb: number };
  note: string;
};

// Common form requirements — always confirm against the official
// notification of the exam you are applying for.
const PRESETS: Preset[] = [
  {
    id: "ssc",
    label: "SSC (CGL / CHSL / GD)",
    photo: { w: 413, h: 531, minKb: 20, maxKb: 50 },
    sign: { w: 413, h: 177, minKb: 10, maxKb: 20 },
    note: "SSC photo aam taur par 20–50 KB aur signature 10–20 KB manga jaata hai.",
  },
  {
    id: "ibps",
    label: "IBPS (Bank PO / Clerk)",
    photo: { w: 200, h: 230, minKb: 20, maxKb: 50 },
    sign: { w: 140, h: 60, minKb: 10, maxKb: 20 },
    note: "IBPS photo 200×230 pixel, signature 140×60 pixel ke aas-paas hota hai.",
  },
  {
    id: "sbi",
    label: "SBI (PO / Clerk)",
    photo: { w: 200, h: 230, minKb: 20, maxKb: 50 },
    sign: { w: 140, h: 60, minKb: 10, maxKb: 20 },
    note: "SBI ke form mein bhi bank wala hi size chalta hai — notification check kar lein.",
  },
  {
    id: "rrb",
    label: "RRB (Railway)",
    photo: { w: 320, h: 240, minKb: 20, maxKb: 50 },
    sign: { w: 320, h: 240, minKb: 10, maxKb: 40 },
    note: "Railway RRB photo aur signature dono ke liye alag KB range deta hai.",
  },
  {
    id: "upsc",
    label: "UPSC",
    photo: { w: 350, h: 350, minKb: 20, maxKb: 300 },
    sign: { w: 350, h: 350, minKb: 20, maxKb: 300 },
    note: "UPSC mein photo aur signature chaukor (square) manga jaata hai.",
  },
  {
    id: "neet",
    label: "NEET / JEE",
    photo: { w: 413, h: 531, minKb: 10, maxKb: 200 },
    sign: { w: 413, h: 177, minKb: 4, maxKb: 30 },
    note: "NEET/JEE mein passport-size photo aur safed kagaz par signature chahiye.",
  },
  {
    id: "pan",
    label: "PAN Card",
    photo: { w: 213, h: 213, minKb: 10, maxKb: 50 },
    sign: { w: 400, h: 200, minKb: 10, maxKb: 50 },
    note: "PAN card ke liye chhoti saaf photo aur signature kaafi hai.",
  },
  {
    id: "passport",
    label: "Passport Size (35×45 mm)",
    photo: { w: 413, h: 531, minKb: 20, maxKb: 100 },
    sign: { w: 413, h: 177, minKb: 10, maxKb: 50 },
    note: "35×45 mm passport photo, safed background ke saath sabse zyada chalti hai.",
  },
];

type Result = { url: string; sizeKb: number; name: string };

async function processImage(
  file: File,
  target: { w: number; h: number; minKb: number; maxKb: number },
  name: string,
): Promise<Result> {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  canvas.width = target.w;
  canvas.height = target.h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not available");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, target.w, target.h);
  // Center-crop to the target aspect ratio so faces are not stretched.
  const scale = Math.max(target.w / bitmap.width, target.h / bitmap.height);
  const dw = bitmap.width * scale;
  const dh = bitmap.height * scale;
  ctx.drawImage(bitmap, (target.w - dw) / 2, (target.h - dh) / 2, dw, dh);

  const toBlob = (quality: number) =>
    new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));

  let blob = await toBlob(0.9);
  for (let q = 0.85; blob && blob.size > target.maxKb * 1024 && q >= 0.2; q -= 0.08) {
    blob = await toBlob(q);
  }
  if (!blob) throw new Error("Image process nahi ho payi");
  return { url: URL.createObjectURL(blob), sizeKb: Math.round(blob.size / 1024), name };
}

function Uploader({
  title,
  spec,
  fileName,
}: {
  title: string;
  spec: { w: number; h: number; minKb: number; maxKb: number };
  fileName: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [originalKb, setOriginalKb] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="glass rounded-2xl border border-border/60 p-6">
      <h3 className="font-display text-lg font-bold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Size: {spec.w}×{spec.h} pixel · {spec.minKb}–{spec.maxKb} KB (JPG)
      </p>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={async (event) => {
          const file = event.target.files?.[0];
          if (!file) return;
          setError(null);
          setOriginalKb(Math.round(file.size / 1024));
          try {
            setResult(await processImage(file, spec, fileName));
          } catch {
            setError("Photo process nahi ho payi. Dusri photo try karein.");
          }
        }}
      />
      <Button className="mt-4 w-full" size="lg" onClick={() => inputRef.current?.click()}>
        {title} chunein
      </Button>
      {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
      {result && (
        <div className="mt-4 space-y-3">
          <img
            src={result.url}
            alt={`${title} preview`}
            className="mx-auto max-h-48 rounded-xl border border-border/60"
          />
          <p className="text-center text-sm text-muted-foreground">
            {originalKb !== null && <>{originalKb} KB → </>}
            <strong className="text-foreground">{result.sizeKb} KB</strong> ready hai
          </p>
          <Button asChild className="w-full" size="lg" variant="outline">
            <a href={result.url} download={result.name}>
              <Download className="h-4 w-4" /> Download karo
            </a>
          </Button>
        </div>
      )}
    </div>
  );
}

function PhotoSizePage() {
  const [presetId, setPresetId] = useState("ssc");
  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 pb-16 pt-12 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Form Photo & Signature Size
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-5xl">
          Form ke liye photo aur signature{" "}
          <span className="text-gradient-tricolor">sahi size mein</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Exam chunein, photo aur signature upload karein, aur sahi pixel/KB wali JPG download
          karein — bilkul free.
        </p>
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[oklch(0.66_0.16_155)]/40 bg-[oklch(0.66_0.16_155)]/10 p-4">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[oklch(0.72_0.16_155)]" />
          <p className="text-base font-semibold">
            Aapki photo aapke phone se bahar nahi jaati.{" "}
            <span className="font-normal text-muted-foreground">
              Saara kaam aapke browser mein hota hai, server par kuch upload nahi hota.
            </span>
          </p>
        </div>

        <label className="mt-8 block">
          <span className="mb-2 block text-sm font-semibold">Kaun sa form hai?</span>
          <select
            className="w-full rounded-xl border border-border/60 bg-card px-3 py-3 text-base outline-none focus:border-primary/60"
            value={presetId}
            onChange={(e) => setPresetId(e.target.value)}
          >
            {PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </label>
        <p className="mt-2 text-sm text-muted-foreground">{preset.note}</p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2" key={preset.id}>
          <Uploader title="Photo" spec={preset.photo} fileName={`${preset.id}-photo.jpg`} />
          <Uploader title="Signature" spec={preset.sign} fileName={`${preset.id}-signature.jpg`} />
        </div>

        <section className="mt-14 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
            Dhyaan dein
          </h2>
          <p>
            Har exam ka size notification ke hisaab se thoda alag ho sakta hai. Form bharne se pehle
            official notification mein diya gaya photo/signature size zaroor mila lein. Photo saaf,
            safed ya halke background par aur bina chashme ke ho to sabse achha rehta hai. Signature
            safed kagaz par kaale pen se karke photo lein.
          </p>

          <p>
            <strong className="text-foreground">Photo reject kyun hoti hai?</strong> Sarkari
            formon mein photo sabse zyada teen karanon se reject hoti hai — size ya KB limit se
            zyada hona, background rang-biranga ya andhera hona, aur chehra bahut chhota ya kata
            hua dikhna. Is tool mein exam chunte hi sahi size aur KB limit apne aap lag jati hai,
            isliye pehli galti yahin ruk jati hai. Background saaf karna ho to pehle{" "}
            <Link to="/background-remover" className="text-primary hover:underline">
              Background Remover
            </Link>{" "}
            se safed background kar lo.
          </p>
          <p>
            <strong className="text-foreground">Signature saaf kaise lein?</strong> Safed kagaz par
            kaale pen se bada signature karo, phir din ki roshni mein seedhi photo lo — parchaai
            nahi padni chahiye. Signature wahi rakho jo aap har jagah karte ho, kyunki pariksha
            kendra par milan hota hai. Documents ki PDF banani ho to{" "}
            <Link to="/document-pdf-maker" className="text-primary hover:underline">
              Document PDF Maker
            </Link>{" "}
            bhi free hai.
          </p>
          <p>
            Sarkari yojana check karni hai?{" "}
            <Link to="/mera-haq-checker" className="text-primary hover:underline">
              Mera Haq Checker
            </Link>{" "}
            par 2 minute mein apni yojana aur documents checklist dekhein.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">Aam sawal</h2>
          <div className="mt-5 space-y-3">
            {[
              {
                q: "Kaun-kaun se exam ke size milte hain?",
                a: "SSC, IBPS, SBI, RRB, UPSC, NEET-JEE, PAN card aur passport jaise aam formon ke taiyaar size milte hain. Apna exam chuno, photo aur signature daalo — size aur KB limit apne aap sahi ho jayegi.",
              },
              {
                q: "Kya ye tool free hai? Photo kahan jati hai?",
                a: "Bilkul free hai aur login bhi nahi chahiye. Photo aapke browser mein hi taiyaar hoti hai, kisi server par upload nahi hoti.",
              },
              {
                q: "Photo ka background kaisa hona chahiye?",
                a: "Safed ya halka background sabse sahi rehta hai. Chehra saaf dikhe, chashma aur topi na ho, aur photo haal ki ho — zyada purani photo pariksha kendra par dikkat de sakti hai.",
              },
              {
                q: "Form mein size alag likha hai, kya karoon?",
                a: "Har exam ka size uske notification ke hisaab se thoda alag ho sakta hai. Form bharne se pehle official notification mein diya gaya size zaroor mila lo — wahi aakhri sach hai.",
              },
              {
                q: "Signature kaale pen se hi kyun?",
                a: "Kaala pen scan mein sabse saaf aata hai. Neela pen halka pad sakta hai aur signature dhundla dikh sakta hai, jisse form mein dikkat aa sakti hai.",
              },
            ].map((f) => (
              <details key={f.q} className="glass rounded-2xl border border-border/60 p-5">
                <summary className="cursor-pointer list-none text-sm font-semibold sm:text-base">
                  {f.q}
                </summary>
                <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

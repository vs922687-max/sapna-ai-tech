import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Download, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";

const TITLE = "Photo & Signature Size Tool for SSC, IBPS, UPSC Forms | Bharat AI Sathi";
const DESCRIPTION =
  "Resize your photo and signature free to the correct pixel and KB size for SSC, IBPS, SBI, RRB, UPSC, NEET, PAN and passport forms. Your photo never leaves your phone; everything happens in your browser.";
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
    note: "SSC usually asks for a photo of 20–50 KB and a signature of 10–20 KB.",
  },
  {
    id: "ibps",
    label: "IBPS (Bank PO / Clerk)",
    photo: { w: 200, h: 230, minKb: 20, maxKb: 50 },
    sign: { w: 140, h: 60, minKb: 10, maxKb: 20 },
    note: "The IBPS photo is around 200×230 pixels and the signature around 140×60 pixels.",
  },
  {
    id: "sbi",
    label: "SBI (PO / Clerk)",
    photo: { w: 200, h: 230, minKb: 20, maxKb: 50 },
    sign: { w: 140, h: 60, minKb: 10, maxKb: 20 },
    note: "SBI forms use the same bank sizes — please check the official notification.",
  },
  {
    id: "rrb",
    label: "RRB (Railway)",
    photo: { w: 320, h: 240, minKb: 20, maxKb: 50 },
    sign: { w: 320, h: 240, minKb: 10, maxKb: 40 },
    note: "Railway RRB gives a separate KB range for the photo and the signature.",
  },
  {
    id: "upsc",
    label: "UPSC",
    photo: { w: 350, h: 350, minKb: 20, maxKb: 300 },
    sign: { w: 350, h: 350, minKb: 20, maxKb: 300 },
    note: "UPSC asks for a square photo and a square signature.",
  },
  {
    id: "neet",
    label: "NEET / JEE",
    photo: { w: 413, h: 531, minKb: 10, maxKb: 200 },
    sign: { w: 413, h: 177, minKb: 4, maxKb: 30 },
    note: "NEET and JEE need a passport-size photo and a signature on white paper.",
  },
  {
    id: "pan",
    label: "PAN Card",
    photo: { w: 213, h: 213, minKb: 10, maxKb: 50 },
    sign: { w: 400, h: 200, minKb: 10, maxKb: 50 },
    note: "For a PAN card, a small clear photo and signature are enough.",
  },
  {
    id: "passport",
    label: "Passport Size (35×45 mm)",
    photo: { w: 413, h: 531, minKb: 20, maxKb: 100 },
    sign: { w: 413, h: 177, minKb: 10, maxKb: 50 },
    note: "A 35×45 mm passport photo with a white background is the most commonly accepted.",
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
  if (!blob) throw new Error("The image could not be processed");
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
            setError("This photo could not be processed. Please try another photo.");
          }
        }}
      />
      <Button className="mt-4 w-full" size="lg" onClick={() => inputRef.current?.click()}>
        Choose {title}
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
            <strong className="text-foreground">{result.sizeKb} KB</strong> — ready
          </p>
          <Button asChild className="w-full" size="lg" variant="outline">
            <a href={result.url} download={result.name}>
              <Download className="h-4 w-4" /> Download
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
          Photo and signature for your form,{" "}
          <span className="text-gradient-tricolor">in the correct size</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Select your exam, upload your photo and signature, and download a JPG in the correct pixel
          and KB size — completely free.
        </p>
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[oklch(0.66_0.16_155)]/40 bg-[oklch(0.66_0.16_155)]/10 p-4">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[oklch(0.72_0.16_155)]" />
          <p className="text-base font-semibold">
            Your photo never leaves your phone.{" "}
            <span className="font-normal text-muted-foreground">
              All the work happens in your browser; nothing is uploaded to a server.
            </span>
          </p>
        </div>

        <label className="mt-8 block">
          <span className="mb-2 block text-sm font-semibold">Which form are you filling?</span>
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
            How this photo and signature size tool helps you
          </h2>
          <p>
            Almost every government job and entrance exam form in India asks for a photograph and a
            signature in a fixed pixel size and a fixed KB range. An SSC candidate may need a photo
            of 20–50 KB, an IBPS bank aspirant a 200×230 pixel photo, and a UPSC candidate a square
            photo and signature. If the file is even slightly bigger than the limit, the form
            website rejects the upload, and many students lose hours at a cyber café just to resize
            two small images. This free tool does that work on your own phone: select your exam,
            upload your photo and signature, and download ready JPG files in the correct size. Your
            images are processed inside your browser itself, so nothing is uploaded to any server
            and your photo never leaves your phone.
          </p>
          <h3 className="font-display text-lg font-bold text-foreground">
            How to use it, step by step
          </h3>
          <ol className="list-decimal space-y-2 pl-6">
            <li>
              Select your form from the list — SSC, IBPS, SBI, RRB (Railway), UPSC, NEET/JEE, PAN
              card or passport size.
            </li>
            <li>
              Read the size note shown below the list so you know the pixel and KB limits for your
              exam.
            </li>
            <li>
              Tap &ldquo;Choose Photo&rdquo; and pick a recent, clear photo of yourself from your
              phone gallery.
            </li>
            <li>
              Check the preview and the final KB size shown below it, then tap Download to save the
              resized JPG.
            </li>
            <li>
              Sign on a plain white paper with a black pen, take a straight photo of the signature
              in daylight, and repeat the same steps in the Signature box.
            </li>
            <li>
              Upload both downloaded files in your online form and confirm that the website accepts
              them without any size error.
            </li>
          </ol>
          <p>
            For example, a student in Patna applying for SSC GD can resize a 3 MB phone photo down
            to the required 20–50 KB range in under a minute, while a NEET aspirant in Indore can
            prepare a passport-size photo and a signature on white paper from home instead of
            visiting a photo studio. A candidate applying for a PAN card from a village in Punjab
            can use the PAN preset for a small, clear photo and signature. Please remember that
            every exam can change its size slightly in its official notification, so always match
            the size given there before submitting the form — the notification is the final word.
          </p>
          <p>
            <strong className="text-foreground">Why are photos rejected?</strong> In government
            forms, photos are most often rejected for three reasons: the size or KB limit is
            exceeded, the background is colourful or dark, or the face looks too small or cut off.
            In this tool, the correct size and KB limit are applied automatically as soon as you
            select your exam, so the first mistake is stopped here itself. If you need to clean the
            background first, make it white with our{" "}
            <Link to="/background-remover" className="text-primary hover:underline">
              Background Remover
            </Link>
            . For a clean signature, sign big with a black pen on white paper and photograph it
            straight in daylight so that no shadow falls on it; keep the same signature you use
            everywhere, because it is matched at the examination centre. If you also need to make a
            PDF of your documents, our{" "}
            <Link to="/document-pdf-maker" className="text-primary hover:underline">
              Document PDF Maker
            </Link>{" "}
            is free as well.
          </p>
          <p>
            Want to check which government schemes you may get? Visit the{" "}
            <Link to="/mera-haq-checker" className="text-primary hover:underline">
              Scheme Eligibility Checker
            </Link>{" "}
            and see your schemes and documents checklist in 2 minutes.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
            Frequently asked questions
          </h2>
          <div className="mt-5 space-y-3">
            {[
              {
                q: "Which exam sizes are available in this tool?",
                a: "Ready-made sizes are available for common forms such as SSC, IBPS, SBI, RRB, UPSC, NEET-JEE, PAN card and passport. Select your exam, add your photo and signature, and the size and KB limit are corrected automatically.",
              },
              {
                q: "Is this tool free? Where does my photo go?",
                a: "It is completely free and no login is needed. Your photo is prepared inside your own browser and is not uploaded to any server.",
              },
              {
                q: "What should the photo background be like?",
                a: "A white or light background works best. Your face should be clearly visible, without spectacles or a cap, and the photo should be recent — a very old photo can create problems at the examination centre.",
              },
              {
                q: "The size written in my form is different. What should I do?",
                a: "Every exam can set a slightly different size in its notification. Before filling the form, always match the size given in the official notification — that is the final authority.",
              },
              {
                q: "Why should the signature be in black pen only?",
                a: "A black pen scans the clearest. A blue pen can look light and the signature may appear faded, which can cause trouble in the form.",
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

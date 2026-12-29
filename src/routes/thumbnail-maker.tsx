import { createFileRoute, Link } from "@tanstack/react-router";
import { MousePointerClick, ShieldCheck, Smartphone } from "lucide-react";
import { ThumbnailMaker } from "@/components/thumbnail-maker";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const TITLE = "Free Thumbnail Maker — YouTube, Reels te Facebook Layi";
const DESCRIPTION =
  "26 ready templates (Horror, Vlog, Gaming, News, Comedy hor vi) naal Canva-style thumbnail banao: apni photo, bold Hindi/Punjabi/English text, stickers, te ik click vich PNG/JPG download. Bina login, bilkul free, photo server te upload nahi hundi.";
const URL = "https://www.bharataisathi.com/thumbnail-maker";

const FAQS = [
  {
    q: "Thumbnail maker bilkul free hai? Login chahida hai?",
    a: "Haan, bilkul free hai te login bilkul nahi chahida. Template chuno, text/photo badlo, download karo — bas.",
  },
  {
    q: "Meri photo server te upload hundi hai?",
    a: "Nahi. Poora tool tuhade phone/computer de browser vich chalda hai. Photo kite upload nahi hundi, is layi tuhadi photo poori safe hai.",
  },
  {
    q: "YouTube thumbnail da sahi size kehda hai?",
    a: "YouTube layi 1280×720 pixels sahi size hai. Reel/Shorts cover layi 1080×1920 te Facebook post layi 1200×630 — teeno size is tool vich ready milde ne.",
  },
  {
    q: "Thumbnail te kinna text likhna chahida hai?",
    a: "Sirf 3-5 shabd sab ton changa chalda hai. Mobile te thumbnail bahut chhota dikhda hai, is layi vadda bold text te tez rang rakho. Poora title thumbnail te dobara na likho.",
  },
  {
    q: "Hindi ja Punjabi text chalega?",
    a: "Haan, Hindi (Devanagari), Punjabi (Gurmukhi) te English — teeno chalange. Font style vich Hind chuno taan Hindi/Punjabi akhar hor saaf dikhange.",
  },
  {
    q: "Download kehde format vich hunda hai?",
    a: "PNG te JPG dono milde ne, bilkul sahi size vich. PNG quality sab ton changi hundi hai; JPG file chhoti hundi hai.",
  },
];

export const Route = createFileRoute("/thumbnail-maker")({
  head: () => ({
    meta: [
      { title: `${TITLE} | Bharat AI Sathi` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: URL },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Hind:wght@600;700&family=Noto+Sans+Gurmukhi:wght@700&family=Oswald:wght@600;700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebApplication",
              name: "Bharat AI Sathi Thumbnail Maker",
              url: URL,
              applicationCategory: "DesignApplication",
              operatingSystem: "Web",
              offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
            },
            {
              "@type": "FAQPage",
              mainEntity: FAQS.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }),
      },
    ],
  }),
  component: ThumbnailMakerPage,
});

function ThumbnailMakerPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pt-14">
        <header className="mx-auto mb-10 max-w-4xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            Nava tool · Bina login · Bilkul free
          </div>
          <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Free Thumbnail Maker
            <span className="mt-2 block text-primary">
              Template chuno, text badlo, download karo
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Canva varga asaan editor — 26 ready templates, apni photo, bold Hindi/Punjabi/English
            text te stickers. YouTube, Reels/Shorts te Facebook, teeno size ready.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MousePointerClick className="h-4 w-4 text-primary" /> 1 minute vich ready
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Smartphone className="h-4 w-4 text-primary" /> Phone te vi asaan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-primary" /> Photo server te nahi jandi
            </span>
          </div>
        </header>

        <ThumbnailMaker />

        <section className="mx-auto mt-16 max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Changa thumbnail kivein banaiye — 5 pakke niyam
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              <strong className="text-foreground">1. Text kam, akhar vadde.</strong> Lok mobile te
              thumbnail ungli jinna chhota vekhde ne. 3-5 shabd, sab ton vadda bold font — isse layi
              is tool de templates vich text pehla hi vadda rakheya hai. Poora video title thumbnail
              te likhna sab ton vaddi galti hai.
            </p>
            <p>
              <strong className="text-foreground">2. Chehra vadda te saaf.</strong> Apni photo pao,
              usnu khiska ke ik side rakho te size vadda karo. Hairani, khushi ja darr wala
              expression aam chehre ton zyada click liyanda hai. Photo da background saaf karna hove
              taan pehla sadda{" "}
              <Link to="/background-remover" className="text-primary hover:underline">
                Background Remover
              </Link>{" "}
              use karo.
            </p>
            <p>
              <strong className="text-foreground">3. Rang tez, contrast zyada.</strong> Peela, laal
              te safed rang kaale outline naal mobile te sab ton saaf dikhde ne. Halke rang te halka
              text bilkul na rakho — scroll vich thumbnail gum ho janda hai.
            </p>
            <p>
              <strong className="text-foreground">4. Ik hi gall kaho.</strong> Thumbnail da kam sirf
              ik sawal khada karna hai — "andar kya tha?", "₹5000 milega?" — jawab video vich.
              Jhootha vaada (clickbait) na karo, lok video chhad ke chale jande ne te channel nu
              nuksan hunda hai.
            </p>
            <p>
              <strong className="text-foreground">5. Download ton pehla chhota karke vekho.</strong>{" "}
              Phone nu door rakho ja akhan sikodo — je text phir vi padheya janda hai, thumbnail
              sahi hai. Je nahi, text hor vadda te shabd hor kam karo.
            </p>
            <p>
              Je tusi professional thumbnail banvana chaunde ho taan sadi{" "}
              <Link to="/services" className="text-primary hover:underline">
                Services
              </Link>{" "}
              page te sirf ₹99 vich thumbnail order kar sakde ho. Reel layi hook te caption chahida
              hove taan{" "}
              <Link to="/creator/shorts-generator" className="text-primary hover:underline">
                Shorts Viral Quick Pack
              </Link>{" "}
              vi free hai.
            </p>
          </div>

          <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">Aam sawal</h2>
          <div className="mt-5 space-y-3">
            {FAQS.map((f) => (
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

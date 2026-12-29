import { createFileRoute, Link } from "@tanstack/react-router";
import { MousePointerClick, ShieldCheck, Smartphone } from "lucide-react";
import { BannerMaker } from "@/components/banner-maker";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const TITLE = "Free Channel Banner Maker — YouTube, Facebook te X Layi";
const DESCRIPTION =
  "25 ready templates (Gaming, Vlog, Horror, News, Comedy hor vi) naal Canva-style channel banner banao: YouTube safe-area guide, apni photo, bold Hindi/Punjabi/English text, stickers, te ik click vich PNG/JPG download. Bina login, bilkul free, photo server te upload nahi hundi.";
const URL = "https://www.bharataisathi.com/banner-maker";

const FAQS = [
  {
    q: "Banner maker bilkul free hai? Login chahida hai?",
    a: "Haan, bilkul free hai te login bilkul nahi chahida. Template chuno, channel da naam/photo badlo, download karo — bas.",
  },
  {
    q: "YouTube channel banner da sahi size kehda hai?",
    a: "YouTube layi 2560×1440 pixels sahi size hai. Facebook cover layi 1640×924 te Twitter/X header layi 1500×500 — teeno size is tool vich ready milde ne.",
  },
  {
    q: "Safe area ki hunda hai? Mera naam phone te kyun katt janda hai?",
    a: "YouTube banner har device te alag crop hunda hai. Beech wala 1235×338 hissa hi phone, computer te TV — har jagah dikhda hai. Is tool vich dashed guide oh hissa dikhandi hai; channel da naam te zaroori text usse vich rakho, phir kite nahi kattega.",
  },
  {
    q: "Meri photo server te upload hundi hai?",
    a: "Nahi. Poora tool tuhade phone/computer de browser vich chalda hai. Photo kite upload nahi hundi, is layi tuhadi photo poori safe hai.",
  },
  {
    q: "Hindi ja Punjabi text chalega?",
    a: "Haan, Hindi (Devanagari), Punjabi (Gurmukhi) te English — teeno chalange. Font style vich Hind chuno taan Hindi/Punjabi akhar hor saaf dikhange.",
  },
  {
    q: "Download kehde format vich hunda hai?",
    a: "PNG te JPG dono milde ne, bilkul sahi size vich. Safe-area guide te selection line download vich nahi aundi.",
  },
];

export const Route = createFileRoute("/banner-maker")({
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
              name: "Bharat AI Sathi Channel Banner Maker",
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
  component: BannerMakerPage,
});

function BannerMakerPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pt-14">
        <header className="mx-auto mb-10 max-w-4xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            Nava tool · Bina login · Bilkul free
          </div>
          <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Free Channel Banner Maker
            <span className="mt-2 block text-primary">
              Template chuno, naam badlo, download karo
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Canva varga asaan editor — 25 ready templates, YouTube safe-area guide, apni photo, bold
            Hindi/Punjabi/English text te stickers. YouTube, Facebook te Twitter/X, teeno size
            ready.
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

        <BannerMaker />

        <section className="mx-auto mt-16 max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Changa channel banner kivein banaiye — 5 pakke niyam
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              <strong className="text-foreground">1. Naam safe area vich rakho.</strong> YouTube
              banner phone te beechon crop ho janda hai. Is tool di dashed guide wala hissa hi har
              device te dikhda hai — channel da naam, tagline te "New Video Roz" wali line usse vich
              rakho. Kinareyan te sirf rang ja photo rakho.
            </p>
            <p>
              <strong className="text-foreground">2. Ik nazar vich samajh aave.</strong> Nava
              visitor 2 second vich faisla karda hai ki channel kehde topic te hai. Naam de thalle
              ik chhoti tagline likho — "Roz horror kahani", "Free AI tools Hindi vich" — taan jo
              topic turant saaf hove.
            </p>
            <p>
              <strong className="text-foreground">3. Upload da time dasso.</strong> "New Video Roz
              🔔" ja "Roz shaam 7 baje live" wali line lokan nu subscribe karan da karan dindi hai.
              Je tusi hafte vich ik video paunde ho, ohi sach likho — jhootha vaada channel da
              bharosa tod da hai.
            </p>
            <p>
              <strong className="text-foreground">4. Rang thumbnail naal milde rakho.</strong>{" "}
              Banner te thumbnail de rang ik jehe hon taan channel pehchaneya janda hai. Thumbnail
              banan layi sadda{" "}
              <Link to="/thumbnail-maker" className="text-primary hover:underline">
                Thumbnail Maker
              </Link>{" "}
              vi free hai, te photo da background saaf karna hove taan{" "}
              <Link to="/background-remover" className="text-primary hover:underline">
                Background Remover
              </Link>{" "}
              use karo.
            </p>
            <p>
              <strong className="text-foreground">5. Download ton pehla phone te vekho.</strong>{" "}
              Banner laan ton baad apna channel phone te kholo. Je naam poora dikhda hai te text
              padheya janda hai, banner sahi hai. Je katteya hai, text nu beech wal khiska ke phir
              download karo.
            </p>
            <p>
              Je tusi professional design banvana chaunde ho taan sadi{" "}
              <Link to="/services" className="text-primary hover:underline">
                Services
              </Link>{" "}
              page te order kar sakde ho — AI video, reel editing te thumbnail, sab saste rate te.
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

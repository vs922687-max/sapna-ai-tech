import { createFileRoute, Link } from "@tanstack/react-router";
import { MousePointerClick, ShieldCheck, Smartphone } from "lucide-react";
import { BannerMaker } from "@/components/banner-maker";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const TITLE = "Free Channel Banner Maker for YouTube, Facebook and X";
const DESCRIPTION =
  "Make a channel banner with 25 ready templates (Gaming, Vlog, Horror, News, Comedy and more) in an easy Canva-style editor: YouTube safe-area guide, your own photo, bold Hindi, Punjabi or English text, stickers, and one-click PNG or JPG download. No login, completely free, and your photo is never uploaded to a server.";
const URL = "https://www.bharataisathi.com/banner-maker";

const FAQS = [
  {
    q: "Is the banner maker completely free? Do I need to log in?",
    a: "Yes, it is completely free and no login is needed. Pick a template, change the channel name and photo, and download. That is all.",
  },
  {
    q: "What is the correct size for a YouTube channel banner?",
    a: "For YouTube the correct size is 2560×1440 pixels. A Facebook cover needs 1640×924 and a Twitter/X header needs 1500×500. All three sizes are ready in this tool.",
  },
  {
    q: "What is the safe area, and why does my name get cut off on a phone?",
    a: "A YouTube banner is cropped differently on every device. Only the middle 1235×338 area is visible everywhere: phone, computer and TV. The dashed guide in this tool marks that area. Keep your channel name and important text inside it and nothing will be cut off.",
  },
  {
    q: "Is my photo uploaded to a server, and can I write in Hindi or Punjabi?",
    a: "No, the whole tool runs in the browser on your phone or computer, so your photo is never uploaded and stays fully safe. Hindi (Devanagari), Punjabi (Gurmukhi) and English text all work; choose the Hind font style to make Hindi and Punjabi letters look extra clear. Downloads are available as PNG and JPG at the exact size, and the safe-area guide and selection lines never appear in the downloaded file.",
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
            New tool · No login · Completely free
          </div>
          <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Free Channel Banner Maker
            <span className="mt-2 block text-primary">
              Pick a template, change the name, download
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
            An easy Canva-style editor with 25 ready templates, a YouTube safe-area guide, your own
            photo, bold Hindi, Punjabi or English text and stickers. All three sizes are ready:
            YouTube, Facebook and Twitter/X.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MousePointerClick className="h-4 w-4 text-primary" /> Ready in about a minute
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Smartphone className="h-4 w-4 text-primary" /> Easy on a phone too
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-primary" /> Your photo never goes to a server
            </span>
          </div>
        </header>

        <BannerMaker />

        <section className="mx-auto mt-16 max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">What this tool does</h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              This free channel banner maker helps YouTube creators, Facebook page owners and
              small businesses in India design a professional banner in about a minute, without
              paying for design software. You get 25 ready templates for gaming, vlogs, horror
              stories, news, comedy and more, an easy editor where you can add your own photo,
              bold text in Hindi, Punjabi or English, and stickers. Correct sizes for YouTube,
              Facebook and Twitter/X are built in, and the dashed safe-area guide shows exactly
              which part of a YouTube banner stays visible on a phone, a computer and a TV.
            </p>
          </div>

          <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">How to use it</h2>
          <ol className="mt-5 list-decimal space-y-3 pl-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <li>Choose the platform first: YouTube (2560×1440), Facebook cover (1640×924) or Twitter/X header (1500×500).</li>
            <li>Pick one of the 25 templates that matches your channel, such as Horror for a story channel or News for a local news page.</li>
            <li>Replace the sample name with your channel or shop name, add a short tagline, and upload your own photo if you wish. Your photo stays in your browser and is never uploaded.</li>
            <li>Keep the name and important text inside the dashed safe-area guide so nothing is cut off on a mobile phone.</li>
            <li>Download the banner as a PNG or JPG at the exact size and upload it to your channel or page. The guide lines do not appear in the downloaded file.</li>
          </ol>

          <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">Five rules for a good channel banner</h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              <strong className="text-foreground">1. Keep the name inside the safe area.</strong>{" "}
              YouTube crops the banner from the middle on a phone. Only the guided middle area
              shows on every device, so keep the channel name, tagline and a line such as “New
              video every day” inside it, and leave only colours or photos near the edges.
            </p>
            <p>
              <strong className="text-foreground">2. Make the topic clear at a glance.</strong> A
              new visitor decides within two seconds what your channel is about. Add a short
              tagline under the name, for example “A horror story every night” for a Punjabi
              horror channel or “Free AI tools in simple language” for a technology channel, so
              the topic is clear immediately.
            </p>
            <p>
              <strong className="text-foreground">3. State your upload time honestly.</strong> A
              line such as “New video every day” or “Live at 7 pm every evening” gives people a
              reason to subscribe. If you upload once a week, write that instead; a false promise
              breaks trust in the channel.
            </p>
            <p>
              <strong className="text-foreground">4. Match your thumbnail colours.</strong> When
              the banner and thumbnails use the same colours, viewers recognise your channel at
              once. For example, a coaching institute in Patiala can use the same blue and yellow
              on its Facebook cover and every class thumbnail. Our{" "}
              <Link to="/thumbnail-maker" className="text-primary hover:underline">
                Thumbnail Maker
              </Link>{" "}
              is also free, and the{" "}
              <Link to="/background-remover" className="text-primary hover:underline">
                Background Remover
              </Link>{" "}
              can clean up your photo before you place it on the banner.
            </p>
            <p>
              <strong className="text-foreground">5. Check it on your phone after uploading.</strong>{" "}
              Open your channel on a mobile phone. If the full name is visible and the text is
              easy to read, the banner is correct. If anything is cut off, move the text towards
              the centre and download it again. If you would rather have a professional design
              made for you, you can order through our{" "}
              <Link to="/services" className="text-primary hover:underline">
                Services
              </Link>{" "}
              page, where AI videos, reel editing and thumbnails are available at low rates.
            </p>
          </div>

          <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">Frequently asked questions</h2>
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

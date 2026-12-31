import { createFileRoute, Link } from "@tanstack/react-router";
import { MousePointerClick, ShieldCheck, Smartphone } from "lucide-react";
import { ThumbnailMaker } from "@/components/thumbnail-maker";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const TITLE = "Free Thumbnail Maker for YouTube, Reels and Facebook";
const DESCRIPTION =
  "Make a thumbnail with 26 ready templates (Horror, Vlog, Gaming, News, Comedy and more) in an easy Canva-style editor: your own photo, bold Hindi, Punjabi or English text, stickers, and one-click PNG or JPG download. No login, completely free, and your photo is never uploaded to a server.";
const URL = "https://www.bharataisathi.com/thumbnail-maker";

const FAQS = [
  {
    q: "Is the thumbnail maker completely free? Do I need to log in?",
    a: "Yes, it is completely free and no login is needed. Pick a template, change the text and photo, and download. That is all.",
  },
  {
    q: "Is my photo uploaded to a server?",
    a: "No. The whole tool runs in the browser on your phone or computer. Your photo is never uploaded anywhere, so it stays fully safe.",
  },
  {
    q: "What is the correct size for a YouTube thumbnail?",
    a: "For YouTube the correct size is 1280×720 pixels. A Reel or Shorts cover needs 1080×1920 and a Facebook post needs 1200×630. All three sizes are ready in this tool, and downloads are available as PNG and JPG at the exact size. PNG gives the best quality; JPG makes a smaller file.",
  },
  {
    q: "How much text should I put on a thumbnail, and can I write in Hindi or Punjabi?",
    a: "Only 3 to 5 words work best, because a thumbnail looks very small on a mobile phone. Use large, bold text in strong colours and do not repeat the full video title. Hindi (Devanagari), Punjabi (Gurmukhi) and English text all work; choose the Hind font style to make Hindi and Punjabi letters look extra clear.",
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
            New tool · No login · Completely free
          </div>
          <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Free Thumbnail Maker
            <span className="mt-2 block text-primary">
              Pick a template, change the text, download
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
            An easy Canva-style editor with 26 ready templates, your own photo, bold Hindi, Punjabi
            or English text and stickers. All three sizes are ready: YouTube, Reels/Shorts and
            Facebook.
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

        <ThumbnailMaker />

        <section className="mx-auto mt-16 max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">What this tool does</h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              This free thumbnail maker helps Indian YouTubers, reel creators and Facebook page
              owners design a bold, click-worthy thumbnail in about a minute, without paying for
              design software. You get 26 ready templates for horror stories, vlogs, gaming, news,
              comedy and more, an easy editor for adding your own photo, big text in Hindi,
              Punjabi or English, and stickers. Correct sizes for YouTube, Reels/Shorts covers
              and Facebook posts are built in, and everything runs in your browser, so your photo
              is never uploaded to a server and no login is needed.
            </p>
          </div>

          <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">How to use it</h2>
          <ol className="mt-5 list-decimal space-y-3 pl-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <li>Choose the size first: YouTube thumbnail (1280×720), Reel or Shorts cover (1080×1920), or Facebook post (1200×630).</li>
            <li>Pick one of the 26 templates that fits your video, such as Horror for a scary story or Gaming for a gameplay video.</li>
            <li>Add your own photo, move it to one side and make it large. For a cleaner look, remove the photo background first with our Background Remover.</li>
            <li>Replace the sample text with just 3 to 5 bold words that raise one question the video will answer.</li>
            <li>Download the thumbnail as a PNG for the best quality, or as a JPG for a smaller file, and upload it with your video.</li>
          </ol>

          <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">Five rules for a good thumbnail</h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              <strong className="text-foreground">1. Less text, bigger letters.</strong> Most
              viewers in India watch on a mobile phone, where a thumbnail is barely the size of a
              thumb. Keep 3 to 5 words in the largest bold font; that is why the templates in
              this tool start with big text. Writing the full video title on the thumbnail is the
              biggest mistake creators make.
            </p>
            <p>
              <strong className="text-foreground">2. A large, clear face.</strong> Add your photo,
              move it to one side and enlarge it. A surprised, happy or frightened expression
              earns more taps than a plain face. For example, a horror storyteller from Punjab
              can use a shocked expression with the words “What was inside?” To clean up the
              photo first, use our{" "}
              <Link to="/background-remover" className="text-primary hover:underline">
                Background Remover
              </Link>
              .
            </p>
            <p>
              <strong className="text-foreground">3. Strong colours, high contrast.</strong>{" "}
              Yellow, red and white with a black outline read most clearly on a phone. Never put
              light text on a light background, or the thumbnail will disappear while people
              scroll.
            </p>
            <p>
              <strong className="text-foreground">4. Say only one thing.</strong> The job of a
              thumbnail is to raise one question, such as “What was inside?” or “Will I get
              ₹5,000?”, and let the video give the answer. Do not make a false promise
              (clickbait): viewers leave quickly and the channel suffers.
            </p>
            <p>
              <strong className="text-foreground">5. Shrink it and check before downloading.</strong>{" "}
              Hold the phone at arm’s length or squint at the screen. If the text is still
              readable, the thumbnail is right. If not, make the letters bigger and the words
              fewer. If you would rather have a professional thumbnail made for you, you can
              order one for just ₹99 through our{" "}
              <Link to="/services" className="text-primary hover:underline">
                Services
              </Link>{" "}
              page. For a reel hook and caption, our{" "}
              <Link to="/creator/shorts-generator" className="text-primary hover:underline">
                Shorts Viral Quick Pack
              </Link>{" "}
              is also free.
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

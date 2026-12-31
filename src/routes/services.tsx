import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { POSTER_PAYMENT } from "@/lib/poster-payment";
import {
  Check,
  Clapperboard,
  Facebook,
  Image as ImageIcon,
  MessageCircle,
  Play,
  Scissors,
  ShieldCheck,
  Sparkles,
  Timer,
} from "lucide-react";

const URL = "https://www.bharataisathi.com/services";
const TITLE = "AI Video, Reel Editing & YouTube Thumbnail Service — Bharat AI Sathi";
const DESC =
  "Get a professional AI video, short reel editing and YouTube thumbnail made at low rates. Order on WhatsApp, see a sample first, and pay only after that.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Bharat AI Sathi Creator Services",
          description: DESC,
          provider: { "@type": "Organization", name: "Bharat AI Sathi" },
          areaServed: "IN",
          offers: SERVICES.map((s) => ({
            "@type": "Offer",
            name: s.name,
            price: String(s.price),
            priceCurrency: "INR",
            url: URL,
          })),
        }),
      },
    ],
  }),
  component: ServicesPage,
});

const SERVICES = [
  {
    icon: Clapperboard,
    name: "AI Video",
    tagline: "A ready AI video for your shop, product or channel",
    price: 299,
    unit: "30-second video",
    popular: true,
    features: [
      "Script + voiceover + music included",
      "In Hindi, Punjabi or Hinglish language",
      "WhatsApp / Instagram / YouTube size",
      "One small change free",
    ],
    orderText:
      "Hello! I would like to get an AI Video made (₹299, 30 seconds). I am sending the details.",
  },
  {
    icon: Scissors,
    name: "Short Reel Editing",
    tagline: "Turn your video into a viral-style reel",
    price: 199,
    unit: "1 reel (up to 60 seconds)",
    popular: false,
    features: [
      "Captions + hook text + trending style",
      "Music and smooth cuts",
      "Vertical 9:16, phone-ready file",
      "One small change free",
    ],
    orderText: "Hello! I would like Short Reel Editing (₹199). I am sending my video.",
  },
  {
    icon: ImageIcon,
    name: "YouTube Thumbnail",
    tagline: "A big, clear thumbnail that brings clicks",
    price: 99,
    unit: "1 thumbnail",
    popular: false,
    features: [
      "Big bold letters, clearly visible on mobile",
      "Text in Hindi or English",
      "1280×720 HD size",
      "One small change free",
    ],
    orderText: "Hello! I would like a YouTube Thumbnail made (₹99). I am sending my video title.",
  },
] as const;

function whatsappUrl(text: string) {
  return `https://wa.me/${POSTER_PAYMENT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

const STEPS = [
  {
    title: "Order on WhatsApp",
    text: "Tap the button below and send your photo or video along with the details.",
  },
  {
    title: "See a sample first",
    text: "We first send a small sample or preview. Move ahead only if you like it.",
  },
  {
    title: "Payment and final file",
    text: "After payment by UPI, the final HD file is sent to you on WhatsApp.",
  },
];

const FAQS = [
  {
    q: "Do I have to pay first?",
    a: "No. See the sample or preview first. Pay by UPI only if you like it, and then you receive the final file.",
  },
  {
    q: "How much time will it take?",
    a: "Usually a thumbnail is ready the same day, and a reel or AI video within 1–2 days. If your work is urgent, please ask on WhatsApp first.",
  },
  {
    q: "What do I have to send?",
    a: "For an AI video, the details and photos of your shop or product; for reel editing, your video; for a thumbnail, your video title and a photo if you have one. We will handle the rest.",
  },
  {
    q: "Is there a guarantee of views?",
    a: "Nobody can honestly guarantee views. We give you professional quality, clear text and a strong hook, which improves the chance of clicks and watch time.",
  },
];

function YoutubeFacade() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative mt-2 aspect-[9/16] w-full overflow-hidden rounded-2xl border bg-black shadow-sm">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src="https://www.youtube.com/embed/iq2kVUs_ZLY?autoplay=1&rel=0"
          title="1 Website = All FREE AI Tools! — Bharat AI Sathi YouTube Short"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 h-full w-full cursor-pointer"
          aria-label="Play the YouTube video: 1 Website = All FREE AI Tools!"
        >
          <img
            src="https://i.ytimg.com/vi/iq2kVUs_ZLY/hqdefault.jpg"
            alt="1 Website = All FREE AI Tools! — Bharat AI Sathi"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <span className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/70 to-transparent p-3 text-left text-sm font-semibold text-white">
            1 Website = All FREE AI Tools!
          </span>
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 shadow-lg transition-transform group-hover:scale-110">
              <Play className="ml-1 h-8 w-8 fill-white text-white" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:py-14">
        <section className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5" /> Creator Services
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
            AI Video, Reel Editing and Thumbnails — low rates, professional work
          </h1>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Get ready content made for your shop, YouTube channel or Instagram page. Order on
            WhatsApp, see a sample first, and pay only if you like it. You may chat with us in
            English, Hindi or Punjabi.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-primary" /> Sample first, payment later
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Timer className="h-4 w-4 text-primary" /> Thumbnail the same day, video in 1–2 days
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MessageCircle className="h-4 w-4 text-primary" /> Chat in Hindi / Punjabi
            </span>
          </div>
        </section>

        <section
          className="mx-auto mt-12 grid max-w-4xl items-center gap-8 sm:grid-cols-2"
          aria-labelledby="services-video-heading"
        >
          <div>
            <h2 id="services-video-heading" className="text-2xl font-bold sm:text-3xl">
              Watch our video first, then place your order
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Watching this reel will give you an idea of the kind of AI videos and reels we make.
              If you like it, order on WhatsApp — sample first, payment later.
            </p>
            <Button asChild className="mt-5" size="lg">
              <a
                href={whatsappUrl(
                  "Hello! I would like an AI Video / Reel made. I am sending the details.",
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" /> Order on WhatsApp
              </a>
            </Button>
          </div>
          <div className="mx-auto w-full max-w-[340px]">
            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl border bg-black shadow-sm">
              <video
                className="absolute inset-0 h-full w-full object-cover"
                src="/services-promo-reel.mp4"
                poster="/services-promo-reel-poster.jpg"
                controls
                playsInline
                preload="metadata"
                aria-label="Bharat AI Sathi services video"
              />
            </div>
            <Button asChild className="mt-3 w-full" size="lg" variant="outline">
              <a
                href="https://www.facebook.com/share/r/1GQHBXKzZM/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook className="mr-2 h-4 w-4" /> Watch on Facebook
              </a>
            </Button>
            <p className="mt-6 text-center text-sm font-semibold">Watch on YouTube too</p>
            <YoutubeFacade />
          </div>
        </section>

        <section className="mt-12 grid gap-6 md:grid-cols-3" aria-label="Services and rates">
          {SERVICES.map((s) => (
            <article
              key={s.name}
              className={`relative flex flex-col rounded-2xl border bg-card p-6 shadow-sm ${
                s.popular ? "border-primary ring-1 ring-primary" : ""
              }`}
            >
              {s.popular && (
                <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-primary-foreground">
                  Most in demand
                </span>
              )}
              <s.icon className="h-8 w-8 text-primary" aria-hidden />
              <h2 className="mt-3 text-xl font-bold">{s.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{s.tagline}</p>
              <p className="mt-4">
                <span className="text-3xl font-extrabold">₹{s.price}</span>{" "}
                <span className="text-sm text-muted-foreground">/ {s.unit}</span>
              </p>
              <ul className="mt-4 flex-1 space-y-2 text-sm">
                {s.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-6 w-full" size="lg">
                <a href={whatsappUrl(s.orderText)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" /> Order on WhatsApp
                </a>
              </Button>
            </article>
          ))}
        </section>

        <section className="mt-10 rounded-2xl border bg-muted/40 p-6 text-center sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">
            Combo pack — all three together for ₹499
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
            1 AI video (30 seconds) + 1 reel editing + 1 YouTube thumbnail. Separately they cost
            ₹597; in the combo, only ₹499. Best for starting a new channel or shop.
          </p>
          <Button asChild className="mt-5" size="lg">
            <a
              href={whatsappUrl(
                "Hello! I would like the Combo Pack (₹499 — AI video + reel editing + thumbnail).",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="mr-2 h-4 w-4" /> Order the combo pack
            </a>
          </Button>
        </section>

        <section className="mx-auto mt-14 max-w-3xl space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <h2 className="text-center text-2xl font-bold text-foreground">
            What these creator services include
          </h2>
          <p>
            Small shops, new YouTube channels and Instagram pages in India often have good products
            and good ideas, but no time or equipment to make professional-looking content. These
            services solve that problem at low, fixed rates. An AI video of 30 seconds costs ₹299
            and includes the script, voiceover and music, in Hindi, Punjabi or Hinglish, sized for
            WhatsApp, Instagram or YouTube. Short reel editing costs ₹199 for one reel of up to 60
            seconds, with captions, hook text, music and smooth cuts in a vertical 9:16, phone-ready
            file. A YouTube thumbnail costs ₹99, in 1280×720 HD size with big bold letters that stay
            clearly visible on a mobile screen, with text in Hindi or English. Every service
            includes one small change free. If you need all three, the combo pack gives one AI
            video, one reel editing and one thumbnail together for ₹499 instead of ₹597 separately.
          </p>
          <h3 className="font-display text-lg font-bold text-foreground">
            How to order, step by step
          </h3>
          <ol className="list-decimal space-y-2 pl-6">
            <li>
              Choose the service you need — AI video, reel editing, thumbnail, or the ₹499 combo
              pack.
            </li>
            <li>
              Tap the WhatsApp order button. A ready message will open; you may continue the chat in
              English, Hindi or Punjabi.
            </li>
            <li>
              Send your material: shop or product details and photos for an AI video, your own video
              for reel editing, or your video title and photo for a thumbnail.
            </li>
            <li>
              We first send you a small sample or preview. Check it carefully and ask for the one
              free small change if needed.
            </li>
            <li>Pay by UPI only after you like the sample. There is no need to pay first.</li>
            <li>
              Receive the final HD file on WhatsApp — usually the same day for a thumbnail, and
              within 1–2 days for a reel or AI video.
            </li>
          </ol>
          <p>
            For example, a kirana shop owner in Ludhiana can get a 30-second AI video of his shop
            made for ₹299 and forward it to customers on WhatsApp. A new YouTube creator in Indore
            can take the combo pack to launch his channel with a video, a reel and a thumbnail
            together. A boutique owner in Jaipur who already shoots her own videos can simply get
            them edited into vertical reels with captions and a strong opening hook for ₹199 each.
            Please note that nobody can honestly guarantee views; what you get is professional
            quality, clear text and a strong hook, which improves the chance of clicks and watch
            time. If your work is urgent, ask on WhatsApp before ordering so that the delivery time
            is clear.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="text-center text-2xl font-bold">How to order</h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.title} className="rounded-2xl border bg-card p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <h3 className="mt-3 font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mx-auto mt-14 max-w-3xl">
          <h2 className="text-center text-2xl font-bold">Frequently asked questions</h2>
          <div className="mt-6 space-y-4">
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-2xl border bg-card p-5">
                <h3 className="font-semibold">{f.q}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            If you would like to make it yourself, our free tools are also available —{" "}
            <Link
              to="/creator/thumbnail-maker"
              className="font-medium text-primary hover:underline"
            >
              Thumbnail Maker
            </Link>
            ,{" "}
            <Link to="/poster-maker" className="font-medium text-primary hover:underline">
              Poster Maker
            </Link>{" "}
            and{" "}
            <Link to="/creator" className="font-medium text-primary hover:underline">
              Creator Studio
            </Link>
            . If you have any question, you can also talk to us through the{" "}
            <Link to="/contact" className="font-medium text-primary hover:underline">
              contact page
            </Link>
            .
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

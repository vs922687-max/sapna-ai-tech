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
  "Kam rate mein professional AI video, short reel editing aur YouTube thumbnail banwayein. WhatsApp par order karein, pehle sample dekhein, phir payment karein.";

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
    tagline: "Dukaan, product ya channel ke liye ready AI video",
    price: 299,
    unit: "30 second video",
    popular: true,
    features: [
      "Script + voiceover + music included",
      "Hindi, Punjabi ya Hinglish language",
      "WhatsApp / Instagram / YouTube size",
      "1 baar free chhota change",
    ],
    orderText: "Namaste! Mujhe AI Video (₹299, 30 second) banwana hai. Details bhej raha/rahi hoon.",
  },
  {
    icon: Scissors,
    name: "Short Reel Editing",
    tagline: "Aapki video ko viral-style reel mein badlein",
    price: 199,
    unit: "1 reel (60 second tak)",
    popular: false,
    features: [
      "Captions + hook text + trending style",
      "Music aur smooth cuts",
      "Vertical 9:16, phone-ready file",
      "1 baar free chhota change",
    ],
    orderText: "Namaste! Mujhe Short Reel Editing (₹199) karwani hai. Video bhej raha/rahi hoon.",
  },
  {
    icon: ImageIcon,
    name: "YouTube Thumbnail",
    tagline: "Click laane wala bada, saaf thumbnail",
    price: 99,
    unit: "1 thumbnail",
    popular: false,
    features: [
      "Bade bold akshar, mobile par saaf dikhe",
      "Hindi ya English text",
      "1280×720 HD size",
      "1 baar free chhota change",
    ],
    orderText: "Namaste! Mujhe YouTube Thumbnail (₹99) banwana hai. Video ka title bhej raha/rahi hoon.",
  },
] as const;

function whatsappUrl(text: string) {
  return `https://wa.me/${POSTER_PAYMENT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

const STEPS = [
  { title: "WhatsApp par order karein", text: "Neeche button dabayein, apni photo/video aur details bhej dein." },
  { title: "Pehle sample dekhein", text: "Hum pehle chhota sample/preview bhejte hain. Pasand aaye tabhi aage badhein." },
  { title: "Payment aur final file", text: "UPI se payment ke baad final HD file WhatsApp par mil jaati hai." },
];

const FAQS = [
  {
    q: "Payment pehle karni padegi?",
    a: "Nahi. Pehle sample/preview dekhein. Pasand aane par hi UPI se payment karein, phir final file milti hai.",
  },
  {
    q: "Kitna time lagega?",
    a: "Aam taur par thumbnail usi din, reel aur AI video 1–2 din mein ready ho jaata hai. Rush kaam ho to WhatsApp par pehle poochh lein.",
  },
  {
    q: "Mujhe kya bhejna hoga?",
    a: "AI video ke liye dukaan/product ki details aur photo; reel editing ke liye apni video; thumbnail ke liye video ka title aur photo (agar hai). Baaki hum sambhal lenge.",
  },
  {
    q: "Kya views ki guarantee hai?",
    a: "Views ki guarantee koi imaandari se nahi de sakta. Hum professional quality, saaf text aur strong hook dete hain jisse click aur watch ka chance badhta hai.",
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
          title="1 Website = Sare FREE AI Tools! — Bharat AI Sathi YouTube Short"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 h-full w-full cursor-pointer"
          aria-label="YouTube video chalao: 1 Website = Sare FREE AI Tools!"
        >
          <img
            src="https://i.ytimg.com/vi/iq2kVUs_ZLY/hqdefault.jpg"
            alt="1 Website = Sare FREE AI Tools! — Bharat AI Sathi"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <span className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/70 to-transparent p-3 text-left text-sm font-semibold text-white">
            1 Website = Sare FREE AI Tools!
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
            AI Video, Reel Editing aur Thumbnail — kam rate, professional kaam
          </h1>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Dukaan, YouTube channel ya Instagram page ke liye ready content banwayein.
            WhatsApp par order karein, pehle sample dekhein, pasand aaye tabhi payment karein.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-primary" /> Pehle sample, phir payment
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Timer className="h-4 w-4 text-primary" /> Thumbnail usi din, video 1–2 din
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MessageCircle className="h-4 w-4 text-primary" /> Hindi / Punjabi mein baat karein
            </span>
          </div>
        </section>

        <section
          className="mx-auto mt-12 grid max-w-4xl items-center gap-8 sm:grid-cols-2"
          aria-labelledby="services-video-heading"
        >
          <div>
            <h2 id="services-video-heading" className="text-2xl font-bold sm:text-3xl">
              Pehle sadi video vekho, phir order karo
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Eh reel vekh ke tuhanu andaza ho javega ke asi kida di AI video te reel
              banande haan. Pasand aave ta WhatsApp te order kar deo — pehle sample,
              phir payment.
            </p>
            <Button asChild className="mt-5" size="lg">
              <a
                href={whatsappUrl("Namaste! Mujhe AI Video / Reel banwana hai. Details bhej raha/rahi hoon.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp par order karein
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
                <Facebook className="mr-2 h-4 w-4" /> Facebook te vekho
              </a>
            </Button>
            <p className="mt-6 text-center text-sm font-semibold">YouTube te vi vekho</p>
            <YoutubeFacade />
          </div>
        </section>

        <section className="mt-12 grid gap-6 md:grid-cols-3" aria-label="Services aur rates">
          {SERVICES.map((s) => (
            <article
              key={s.name}
              className={`relative flex flex-col rounded-2xl border bg-card p-6 shadow-sm ${
                s.popular ? "border-primary ring-1 ring-primary" : ""
              }`}
            >
              {s.popular && (
                <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-primary-foreground">
                  Sabse zyada demand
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
                  <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp par order karein
                </a>
              </Button>
            </article>
          ))}
        </section>

        <section className="mt-10 rounded-2xl border bg-muted/40 p-6 text-center sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">Combo pack — teeno ek saath ₹499</h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
            1 AI video (30 second) + 1 reel editing + 1 YouTube thumbnail. Alag-alag ₹597,
            combo mein sirf ₹499. Naye channel ya dukaan ki shuruaat ke liye best.
          </p>
          <Button asChild className="mt-5" size="lg">
            <a
              href={whatsappUrl("Namaste! Mujhe Combo Pack (₹499 — AI video + reel editing + thumbnail) chahiye.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="mr-2 h-4 w-4" /> Combo pack order karein
            </a>
          </Button>
        </section>

        <section className="mt-14">
          <h2 className="text-center text-2xl font-bold">Order kaise karein?</h2>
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
          <h2 className="text-center text-2xl font-bold">Aksar poochhe jaane wale sawaal</h2>
          <div className="mt-6 space-y-4">
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-2xl border bg-card p-5">
                <h3 className="font-semibold">{f.q}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Khud banana chahein to hamare free tools bhi hain —{" "}
            <Link to="/creator/thumbnail-maker" className="font-medium text-primary hover:underline">
              Thumbnail Maker
            </Link>
            ,{" "}
            <Link to="/poster-maker" className="font-medium text-primary hover:underline">
              Poster Maker
            </Link>{" "}
            aur{" "}
            <Link to="/creator" className="font-medium text-primary hover:underline">
              Creator Studio
            </Link>
            . Koi sawaal ho to{" "}
            <Link to="/contact" className="font-medium text-primary hover:underline">
              contact page
            </Link>{" "}
            se bhi baat kar sakte hain.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

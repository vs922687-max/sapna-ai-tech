import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const FAQS = [
  {
    q: "Bharat AI Sathi kya hai?",
    a: "Bharat AI Sathi ek premium, made-for-India AI suite hai jismein chat, translator, PDF chat, voice assistant, coding assistant aur 98 free tools shamil hain — Hindi, English aur 10+ Indian languages mein.",
  },
  {
    q: "Kya Bharat AI Sathi free hai?",
    a: "Haan, Free plan hamesha ke liye free hai — 20 messages per day AI chat aur 10+ Indian languages ke saath. Paid plans Starter ₹99/month se shuru hote hain (100 messages per day), Pro ₹499/month hai.",
  },
  {
    q: "Kaunsa AI model use hota hai?",
    a: "AI chat aur text tools ke liye Google Gemini 2.5 Flash primary model hai. Kuch doosri AI features alag models use kar sakti hain.",
  },
  {
    q: "Kya mera data secure hai?",
    a: "Hum aapka personal data nahi bechte. Saved data par account-based access rules hain. AI jawab banane ke liye aapka prompt aur bheja gaya content AI service providers tak jaata hai; isliye chats ko end-to-end encrypted kehna sahi nahi hoga. Password, OTP ya bank details AI tools mein na bhejein. Poori jaankari Privacy Policy mein padhein.",
  },
  {
    q: "Kaunsi Indian languages support hoti hain?",
    a: "Hindi, English, Tamil, Bengali, Marathi, Telugu, Gujarati, Kannada, Malayalam, Punjabi aur Odia — sab natively supported hain, sirf translated nahi.",
  },
  {
    q: "Kya main mobile par use kar sakta hun?",
    a: "Haan, poori website fully responsive hai aur mobile, tablet aur desktop — sab par smoothly kaam karti hai. Tier 2 aur Tier 3 cities ke slow networks ke liye bhi optimized hai.",
  },
  {
    q: "Payment kaise karein?",
    a: "Abhi payment Paytm UPI QR scan karke ya UPI ID 8146896118@ptsbi par hoti hai. Pro/Team plan ke liye payment ke baad 12-digit UTR submit karein; payment verify hone par plan activate hota hai, sirf UTR bhejne se nahi. Card, net-banking aur alag wallet checkout abhi available nahi hain. HD poster orders ki receipt WhatsApp par manually review hoti hai.",
  },
  {
    q: "Refund policy kya hai?",
    a: "Refund & Cancellation Policy ke mutabik duplicate payment, confirmed wrong amount, ya payment ke baad service/file deliver na hone jaise cases review kiye jaate hain. Har purchase par 7-day ya no-questions-asked refund guarantee nahi hai. Request ke liye UTR aur payment receipt ke saath support@bharataisathi.com ya WhatsApp par sampark karein.",
  },
];

const URL = "https://www.bharataisathi.com/faq";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Bharat AI Sathi" },
      { name: "description", content: "Bharat AI Sathi ke baare mein sabhi frequently asked questions — pricing, features, languages, security aur payments." },
      { property: "og:title", content: "FAQ — Bharat AI Sathi" },
      { property: "og:description", content: "Common questions about Bharat AI Sathi — India's premium AI companion." },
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
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: FAQPage,
});

function FAQPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto max-w-3xl px-4 pb-16 pt-14 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Help Center</p>
          <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
            Frequently asked <span className="text-gradient-tricolor">questions</span>
          </h1>
          <p className="mt-4 text-muted-foreground">
            Bharat AI Sathi ke baare mein sab kuch jo aap jaanna chahte hain.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {FAQS.map((f) => (
            <details
              key={f.q}
              className="glass group rounded-2xl border border-border/60 p-6 open:border-primary/40"
            >
              <summary className="cursor-pointer list-none font-display text-lg font-semibold marker:hidden">
                <span className="flex items-center justify-between gap-4">
                  {f.q}
                  <span className="text-primary transition-transform group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}

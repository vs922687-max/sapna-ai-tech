import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const FAQS = [
  {
    q: "What is Bharat AI Sathi?",
    a: "Bharat AI Sathi is a premium, made-for-India AI suite that includes chat, a translator, PDF chat, a voice assistant, a coding assistant and 109 free tools — in Hindi, English and 10+ Indian languages.",
  },
  {
    q: "Is Bharat AI Sathi free?",
    a: "Yes, the Free plan is free forever — with 20 AI chat messages per day and 10+ Indian languages. Paid plans start with Starter at ₹99/month (100 messages per day); Pro is ₹499/month.",
  },
  {
    q: "Which AI model is used?",
    a: "Google Gemini 2.5 Flash is the primary model for AI chat and text tools. Some other AI features may use different models.",
  },
  {
    q: "Is my data secure?",
    a: "We do not sell your personal data. Saved data is protected by account-based access rules. To generate AI replies, your prompt and the content you submit are sent to AI service providers, so it would not be correct to call chats end-to-end encrypted. Do not send passwords, OTPs or bank details in AI tools. Read the full details in the Privacy Policy.",
  },
  {
    q: "Which Indian languages are supported?",
    a: "Hindi, English, Tamil, Bengali, Marathi, Telugu, Gujarati, Kannada, Malayalam, Punjabi and Odia — all natively supported, not just translated.",
  },
  {
    q: "Can I use it on mobile?",
    a: "Yes, the whole website is fully responsive and works smoothly on mobile, tablet and desktop. It is also optimised for slow networks in Tier 2 and Tier 3 cities.",
  },
  {
    q: "How do I pay?",
    a: "Payment is currently made by scanning the Paytm UPI QR code or paying to UPI ID 8146896118@ptsbi. For a Pro/Team plan, submit the 12-digit UTR after payment; the plan is activated once the payment is verified, not merely by sending the UTR. Card, net-banking and separate wallet checkout are not currently available. Receipts for HD poster orders are reviewed manually on WhatsApp.",
  },
  {
    q: "What is the refund policy?",
    a: "Under the Refund & Cancellation Policy, cases such as a duplicate payment, a confirmed wrong amount, or a service/file not delivered after payment are reviewed. There is no 7-day or no-questions-asked refund guarantee on every purchase. To make a request, contact support@bharataisathi.com or WhatsApp with your UTR and payment receipt.",
  },
];

const URL = "https://www.bharataisathi.com/faq";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Bharat AI Sathi" },
      { name: "description", content: "All frequently asked questions about Bharat AI Sathi — pricing, features, languages, security and payments." },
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
            Everything you want to know about Bharat AI Sathi.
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

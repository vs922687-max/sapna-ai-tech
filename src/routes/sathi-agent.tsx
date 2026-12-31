import { createFileRoute, Link } from "@tanstack/react-router";
import { Bot, FileCheck2, Landmark, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SathiAgentChat } from "@/components/sathi-agent-widget";
import { Button } from "@/components/ui/button";

const URL = "https://www.bharataisathi.com/sathi-agent";
const TITLE = "Sathi Agent — 10 Questions Free | Bharat AI Sathi";
const DESC =
  "Need an agent\u2019s help with some work? Use Sathi Agent — answers to 10 questions free. Guidance on forms, government schemes and documents. You may ask in English, Hindi, Punjabi or Hinglish.";

export const Route = createFileRoute("/sathi-agent")({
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
  }),
  component: SathiAgentPage,
});

const HELPS = [
  {
    icon: Landmark,
    title: "Government scheme guidance",
    text: "Which scheme you may get and what the eligibility is — in simple language.",
  },
  {
    icon: FileCheck2,
    title: "Forms and documents",
    text: "How to fill a form step by step, and how to keep your documents checklist ready in advance.",
  },
  {
    icon: Wrench,
    title: "The right tool for your work",
    text: "Photo size, document PDF, deadline reminder — it will guide you to the right free tool.",
  },
  {
    icon: ShieldCheck,
    title: "A safe helper",
    text: "It never asks for your Aadhaar number, bank details or OTP. That is a firm promise.",
  },
];

function SathiAgentPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <section>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary">
              <Sparkles className="h-3.5 w-3.5" /> New · Sathi Agent
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">
              Need an agent&rsquo;s help with some work?
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Then you can use Sathi Agent — you will get{" "}
              <strong className="text-foreground">answers to 10 questions free</strong>. Whether you
              have to fill a form, need information about a government scheme, or want a documents
              list, just ask. You may ask in English, Hindi, Punjabi or Hinglish, whichever is
              easiest for you.
            </p>
            <div className="mt-6 rounded-2xl border border-primary/30 bg-primary/5 p-5">
              <p className="font-semibold">More than 10 questions?</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                For more questions than that, or if you need the agent for filling a form or any
                other work, a charge will apply — the Starter plan is only{" "}
                <strong className="text-foreground">₹99/month</strong>. With the plan you can get
                much more work done through the agent, within the daily free limit.
              </p>
              <Button
                asChild
                className="mt-4 bg-gradient-primary text-primary-foreground hover:opacity-90"
              >
                <Link to="/pricing">See the Starter plan at ₹99/month</Link>
              </Button>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {HELPS.map((h) => (
                <div key={h.title} className="glass rounded-2xl p-5">
                  <h.icon className="h-6 w-6 text-primary" />
                  <h2 className="mt-3 font-display font-semibold">{h.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{h.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 flex gap-2 text-sm text-muted-foreground">
              <Bot className="mt-0.5 h-4 w-4 shrink-0" />
              This is an AI helper, not a government office. Its answers are for guidance only —
              always check the final information, last date and fees on the official government
              portal.
            </p>
          </section>
          <SathiAgentChat className="h-[min(680px,calc(100dvh-8rem))] min-h-[520px]" />
        </div>

        <section className="mx-auto mt-14 max-w-4xl space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
            What Sathi Agent does, and how to use it
          </h2>
          <p>
            Government forms and schemes in India can feel confusing: which scheme applies to your
            family, which documents are needed, what the last date is, and which free tool on this
            website will resize your photo or make your document PDF. Sathi Agent is an AI helper
            that answers exactly these kinds of questions in simple language. You get answers to 10
            questions free, with no need to visit an office or pay anyone just to understand the
            first step. It can explain scheme eligibility, guide you through filling a form step by
            step, help you prepare a documents checklist in advance, and point you to the right free
            tool — such as the photo and signature size tool, the document PDF maker or the deadline
            reminder. It is a safe helper: it never asks for your Aadhaar number, bank details or
            OTP, and you should never share those with anyone who asks.
          </p>
          <h3 className="font-display text-lg font-bold text-foreground">
            How to use it, step by step
          </h3>
          <ol className="list-decimal space-y-2 pl-6">
            <li>Open the chat box on this page and type your question in your own words.</li>
            <li>
              You may ask in English, Hindi, Punjabi or Hinglish — for example, ask which scheme a
              farmer in Punjab may get, or which documents a scholarship form needs.
            </li>
            <li>
              Read the answer carefully and ask a follow-up question if any step is not clear; each
              question counts towards your 10 free questions.
            </li>
            <li>
              If the agent suggests a free tool on this website, open that tool and complete the
              work there, such as resizing a photo or saving a last date.
            </li>
            <li>
              Before you finally apply or pay any fee, confirm the information, last date and fees
              on the official government portal, because this AI helper is not a government office.
            </li>
            <li>
              If you need more than 10 questions, or help with filling a form or other work, see the
              Starter plan at ₹99/month on the pricing page.
            </li>
          </ol>
          <p>
            For example, a mother in a village in Haryana can ask which scheme may help with her
            daughter&rsquo;s studies and what documents to keep ready. A student in Delhi applying
            for SSC can ask what photo size the form needs and be guided to the correct free tool. A
            shopkeeper in Amritsar can ask how to keep his documents in one PDF within the size
            limit of an online form. In each case, the agent gives guidance in simple language, and
            the final application is always made by you on the official website. Remember that the
            answers are for guidance only: scheme rules, last dates and fees can change, so the
            official government portal is always the final authority.
          </p>
          <h3 className="font-display text-lg font-bold text-foreground">
            Frequently asked questions
          </h3>
          <div className="space-y-3">
            {[
              {
                q: "How many questions can I ask free?",
                a: "You get answers to 10 questions free. For more questions, or for help with filling a form or other work, a charge applies — the Starter plan is ₹99/month, within the daily free limit.",
              },
              {
                q: "In which language can I ask my question?",
                a: "You may ask in English, Hindi, Punjabi or Hinglish, whichever is easiest for you. The agent is made for Indian users who are more comfortable in their own language.",
              },
              {
                q: "Will Sathi Agent ask for my Aadhaar number, bank details or OTP?",
                a: "No, never. It is a safe helper and does not ask for your Aadhaar number, bank details or OTP. Do not share these with anyone.",
              },
              {
                q: "Can I fully depend on the agent\u2019s answers?",
                a: "The answers are for guidance only, because Sathi Agent is an AI helper, not a government office. Always check the final information, last date and fees on the official government portal before applying.",
              },
            ].map((f) => (
              <details key={f.q} className="glass rounded-2xl border border-border/60 p-5">
                <summary className="cursor-pointer list-none text-sm font-semibold text-foreground sm:text-base">
                  {f.q}
                </summary>
                <p className="mt-2 text-sm">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

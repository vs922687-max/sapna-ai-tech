import { createFileRoute, Link } from "@tanstack/react-router";
import { Bot, FileCheck2, Landmark, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SathiAgentChat } from "@/components/sathi-agent-widget";
import { Button } from "@/components/ui/button";

const URL = "https://www.bharataisathi.com/sathi-agent";
const TITLE = "Sathi Agent — 10 Sawal Free | Bharat AI Sathi";
const DESC =
  "Kise kamm vich agent di help chahidi hai taan Sathi Agent use karo — sirf 10 sawalan de jawab free vich. Form, sarkari yojana te documents di salah Hinglish/Punjabi vich.";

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
  { icon: Landmark, title: "Sarkari yojana salah", text: "Kehdi yojana mil sakdi hai, eligibility ki hai — easy bhasha vich." },
  { icon: FileCheck2, title: "Form te documents", text: "Form bharna step-by-step, documents checklist pehle hi taiyar karo." },
  { icon: Wrench, title: "Sahi tool tak rasta", text: "Photo size, document PDF, deadline reminder — sahi free tool tak le jayega." },
  { icon: ShieldCheck, title: "Safe helper", text: "Aadhaar, bank ya OTP kade nahi mangda. Eh gall pakki hai." },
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
              Kise kamm vich agent di help chahidi hai?
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Taan Sathi Agent use kar sakde ho — <strong className="text-foreground">sirf 10 sawalan de jawab free vich</strong> milange.
              Form bharna hove, sarkari yojana di jaankari chahidi hove, ja documents di list — bas puchho, Hinglish/Punjabi vich jawab milega.
            </p>
            <div className="mt-6 rounded-2xl border border-primary/30 bg-primary/5 p-5">
              <p className="font-semibold">10 sawal ton upar?</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Is ton upar sawal, form fill ja kise kamm layi agent chahida hai taan shulk dena pavega —
                Starter plan sirf <strong className="text-foreground">₹99/month</strong>. Plan naal agent ton hor zyada kamm
                karwa sakde ho, roz di free limit de andar.
              </p>
              <Button asChild className="mt-4 bg-gradient-primary text-primary-foreground hover:opacity-90">
                <Link to="/pricing">Starter ₹99/month vekho</Link>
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
              Eh AI helper hai, sarkari daftar nahi. Jawab salah layi hai — final jaankari, last date te fees
              official sarkari portal te zaroor check karo.
            </p>
          </section>
          <SathiAgentChat className="h-[min(680px,calc(100dvh-8rem))] min-h-[520px]" />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

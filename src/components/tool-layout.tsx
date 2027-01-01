import { Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArrowRight, Home } from "lucide-react";
import type { UtilityTool } from "@/lib/utility-tools";
import { relatedTools, CATEGORIES } from "@/lib/utility-tools";
import { UTILITY_TOOL_GUIDES } from "@/lib/utility-tool-guides";
import type { ReactNode } from "react";


const CATEGORY_EXAMPLES: Record<string, string> = {
  text: "For example, a student in Jaipur can count the words in an essay before submission, a teacher can clean a list of names copied from a register, and a creator can fix the capitalisation of a video title before publishing it.",
  calculator: "For example, a family in Surat can estimate a home-loan EMI before visiting the bank, a shopkeeper in Kanpur can work out GST on a bill, and a student can calculate exact age on the cut-off date of a government exam form.",
  seo: "For example, a small business owner in Kochi can prepare meta tags for a new service page, a blogger can create a clean URL slug for an article, and a freelancer can generate a sitemap or robots file for a client's website.",
  developer: "For example, a developer in Bengaluru can format a JSON response while debugging an API, a student can encode a URL for a project, and a freelancer can validate markup before handing a website over to a client.",
  utility: "For example, a kirana store owner can generate a UPI QR code for the counter, a teacher can run a countdown timer during a classroom test, and a job seeker can create a strong, unique password for a new account.",
  image: "For example, an applicant in Lucknow can resize a photo for an online form, a seller can compress product images before uploading them to a marketplace, and a creator can crop a banner to the size a platform requires.",
};

export function ToolLayout({ tool, children }: { tool: UtilityTool; children: ReactNode }) {
  const Icon = tool.icon;
  const related = relatedTools(tool.slug, tool.category);
  const guide = UTILITY_TOOL_GUIDES[tool.slug];
  const cat = CATEGORIES.find((c) => c.id === tool.category)!;

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto max-w-5xl px-4 pb-20 pt-10 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Link to="/" className="inline-flex items-center gap-1 hover:text-foreground"><Home className="h-3 w-3" /> Home</Link>
          <ArrowRight className="h-3 w-3" />
          <Link to="/tools" className="hover:text-foreground">Tools</Link>
          <ArrowRight className="h-3 w-3" />
          <span className="text-foreground">{cat.label}</span>
          <ArrowRight className="h-3 w-3" />
          <span className="truncate text-foreground">{tool.title}</span>
        </nav>

        <header className="glass-strong mb-6 rounded-2xl border border-border/60 p-6 shadow-elegant sm:p-8">
          <div className="flex items-start gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[oklch(0.76_0.17_55)]/25 to-[oklch(0.68_0.2_30)]/10 text-[oklch(0.76_0.17_55)] ring-1 ring-[oklch(0.76_0.17_55)]/30">
              <Icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-primary">{cat.label}</p>
              <h1 className="mt-1 font-display text-2xl font-bold sm:text-3xl">{tool.title}</h1>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">{tool.description}</p>
            </div>
          </div>
        </header>

        <div className="glass rounded-2xl border border-border/60 p-4 shadow-elegant sm:p-6">
          {children}
        </div>


        {/* Guide */}
        {guide ? (
          <section className="mt-10 space-y-5 text-sm leading-relaxed text-muted-foreground">
            <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">{guide.title}</h2>
            <p>{guide.intro}</p>
            <h3 className="font-display text-lg font-semibold text-foreground">Step-by-step use</h3>
            <ol className="list-decimal space-y-2 pl-5">
              {guide.steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
            <div className="rounded-xl border border-border/60 bg-card/40 p-4">
              <h3 className="mb-2 font-semibold text-foreground">Illustrative example</h3>
              <p>{guide.example}</p>
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground">Before you use the result</h3>
            <ul className="list-disc space-y-2 pl-5">
              {guide.checks.map((check) => <li key={check}>{check}</li>)}
            </ul>
            <h3 className="font-display text-lg font-semibold text-foreground">Limitations and privacy</h3>
            <p>{guide.limits}</p>
          </section>
        ) : (
        <section className="mt-10 space-y-5 text-sm leading-relaxed text-muted-foreground">
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">About the {tool.title}</h2>
          <p>
            {tool.description} This free {cat.label.toLowerCase()} tool on Bharat AI Sathi runs
            directly in your browser on a phone, tablet or computer, so you do not need to install
            anything or create an account to use it. It is made for everyday tasks in India —
            students preparing assignments and exam forms, job seekers polishing applications,
            shop owners preparing prices and offers, creators preparing posts, and office users
            who need a quick, accurate result without opening heavy software.
          </p>
          <p>
            Because the work happens on your own device, your text, numbers and files are not
            uploaded to our servers for this tool. That makes it suitable for routine personal
            and business use, although you should still avoid entering passwords, OTPs or other
            secrets into any website. If a result will be used in an official form, a payment, a
            legal document or a published page, always compare it once with the original source
            before you rely on it.
          </p>
          <h3 className="font-display text-lg font-semibold text-foreground">How to use it</h3>
          <ol className="list-decimal space-y-2 pl-5">
            <li>Open the {tool.title} above and enter or paste your input in the boxes provided. Check units, dates and spelling before you calculate or convert.</li>
            <li>Choose any options shown on the page, such as format, size, rate or output type, so the result matches your requirement.</li>
            <li>Read the result carefully. If your input changes, update the values and run the tool again instead of editing the output by hand.</li>
            <li>Copy or download the result where the tool offers it, then paste it into your form, document, message or website and verify it in place.</li>
          </ol>
          <h3 className="font-display text-lg font-semibold text-foreground">Practical examples</h3>
          <p>
            {CATEGORY_EXAMPLES[tool.category]} In each case the value of the tool is speed with
            fewer manual mistakes: you enter the facts once, see the result immediately, and can
            try a second value — a different price, date, size or wording — without starting
            again. Keep your original input saved somewhere safe so you can repeat or correct the
            task later.
          </p>
          <h3 className="font-display text-lg font-semibold text-foreground">Accuracy and privacy</h3>
          <p>
            Results depend entirely on the values you enter, so a wrong date, rate or unit will
            produce a wrong answer. Rounding can also differ from a bank, employer or government
            portal; where an official figure exists, the official figure prevails. This tool is
            provided for general information and everyday convenience, not as financial, legal,
            medical or tax advice. For decisions involving money, health or official submissions,
            confirm the outcome with the relevant professional or official source.
          </p>
        </section>
        )}

        {/* FAQ */}
        <section className="mt-10">
          <h2 className="font-display text-xl font-bold sm:text-2xl">Frequently asked questions</h2>
          <div className="mt-4 space-y-3">
            {tool.faqs.map((f) => (
              <details key={f.q} className="glass group rounded-xl border border-border/60 p-4 open:shadow-glow">
                <summary className="cursor-pointer list-none text-sm font-medium">
                  <span className="mr-2 text-primary">▸</span>{f.q}
                </summary>
                <p className="mt-2 pl-5 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-xl font-bold sm:text-2xl">Related tools</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => {
                const RI = r.icon;
                return (
                  <Link key={r.slug} to="/tools/$slug" params={{ slug: r.slug }} className="group flex items-start gap-3 rounded-xl border border-border/60 bg-card/40 p-4 backdrop-blur transition-colors hover:border-primary/40">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><RI className="h-4 w-4" /></div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold group-hover:text-primary">{r.title}</p>
                      <p className="line-clamp-1 text-xs text-muted-foreground">{r.description}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </section>
      <SiteFooter />
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CheckCircle2, ExternalLink, ShieldCheck, Share2, Copy } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { checkSchemes, INDIAN_STATES, type HaqAnswers, type Scheme } from "@/lib/mera-haq";

const TITLE = "Scheme Eligibility Checker — Government Schemes You May Get | Bharat AI Sathi";
const DESCRIPTION =
  "Find out in 2 minutes which Indian government schemes you may be eligible for, which documents you need, and where the official application link is. Free, with no login. We never ask for your Aadhaar number, bank details or OTP.";
const PAGE_URL = "https://www.bharataisathi.com/mera-haq-checker";

export const Route = createFileRoute("/mera-haq-checker")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: MeraHaqPage,
});

const DEFAULTS: HaqAnswers = {
  state: "Punjab",
  ageGroup: "18-39",
  gender: "mahila",
  occupation: "kisan",
  income: "1-3",
  category: "general",
  land: "nahi",
  house: "pakka",
  special: "koi-nahi",
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      {children}
    </label>
  );
}

const selectClass =
  "w-full rounded-xl border border-border/60 bg-card px-3 py-3 text-base outline-none focus:border-primary/60";

function MeraHaqPage() {
  const [answers, setAnswers] = useState<HaqAnswers>(DEFAULTS);
  const [showResult, setShowResult] = useState(false);
  const [copied, setCopied] = useState(false);
  const results = useMemo(() => (showResult ? checkSchemes(answers) : []), [answers, showResult]);

  const set = <K extends keyof HaqAnswers>(key: K, value: HaqAnswers[K]) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    setShowResult(false);
  };

  const shareText = `I may be eligible for ${results.length} government schemes (${results
    .slice(0, 3)
    .map((s) => s.name)
    .join(", ")}). Check yours free in 2 minutes: ${PAGE_URL}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 pb-16 pt-12 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Scheme Eligibility Checker
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-5xl">
          Find out in 2 minutes:{" "}
          <span className="text-gradient-tricolor">which schemes can you get?</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Which government schemes you may be eligible for, which documents you will need, and where
          the official application link is — all in simple English. It is free, and no login is
          needed.
        </p>
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[oklch(0.66_0.16_155)]/40 bg-[oklch(0.66_0.16_155)]/10 p-4">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[oklch(0.72_0.16_155)]" />
          <p className="text-base font-semibold">
            We never ask for your Aadhaar number, bank details or OTP.{" "}
            <span className="font-normal text-muted-foreground">
              Your answers stay on your own phone and are not sent anywhere.
            </span>
          </p>
        </div>

        <form
          className="glass mt-8 grid gap-5 rounded-3xl border border-border/60 p-6 sm:grid-cols-2 sm:p-8"
          onSubmit={(event) => {
            event.preventDefault();
            setShowResult(true);
            document.getElementById("haq-result")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <Field label="1. Which state do you live in?">
            <select
              className={selectClass}
              value={answers.state}
              onChange={(e) => set("state", e.target.value)}
            >
              {INDIAN_STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </Field>
          <Field label="2. What is your age?">
            <select
              className={selectClass}
              value={answers.ageGroup}
              onChange={(e) => set("ageGroup", e.target.value as HaqAnswers["ageGroup"])}
            >
              <option value="under18">Under 18</option>
              <option value="18-39">18 – 39 years</option>
              <option value="40-59">40 – 59 years</option>
              <option value="60plus">60 years or above</option>
            </select>
          </Field>
          <Field label="3. Who are you?">
            <select
              className={selectClass}
              value={answers.gender}
              onChange={(e) => set("gender", e.target.value as HaqAnswers["gender"])}
            >
              <option value="mahila">Woman / Girl</option>
              <option value="purush">Man / Boy</option>
              <option value="anya">Other</option>
            </select>
          </Field>
          <Field label="4. What work do you do?">
            <select
              className={selectClass}
              value={answers.occupation}
              onChange={(e) => set("occupation", e.target.value as HaqAnswers["occupation"])}
            >
              <option value="kisan">Farmer (agriculture)</option>
              <option value="student">Student (studying)</option>
              <option value="naukri">Salaried job</option>
              <option value="dukaan">Shop / small business / street vendor</option>
              <option value="ghar">Homemaker</option>
              <option value="mazdoor">Daily-wage worker / artisan</option>
              <option value="berozgaar">Not working at present</option>
            </select>
          </Field>
          <Field label="5. What is your family’s yearly income?">
            <select
              className={selectClass}
              value={answers.income}
              onChange={(e) => set("income", e.target.value as HaqAnswers["income"])}
            >
              <option value="under1">Less than ₹1 lakh</option>
              <option value="1-3">₹1 – 3 lakh</option>
              <option value="3-8">₹3 – 8 lakh</option>
              <option value="above8">More than ₹8 lakh</option>
            </select>
          </Field>
          <Field label="6. What is your category?">
            <select
              className={selectClass}
              value={answers.category}
              onChange={(e) => set("category", e.target.value as HaqAnswers["category"])}
            >
              <option value="general">General</option>
              <option value="obc">OBC</option>
              <option value="sc">SC</option>
              <option value="st">ST</option>
            </select>
          </Field>
          <Field label="7. Do you own agricultural land?">
            <select
              className={selectClass}
              value={answers.land}
              onChange={(e) => set("land", e.target.value as HaqAnswers["land"])}
            >
              <option value="haan">Yes, I own land</option>
              <option value="nahi">No</option>
            </select>
          </Field>
          <Field label="8. What kind of house do you live in?">
            <select
              className={selectClass}
              value={answers.house}
              onChange={(e) => set("house", e.target.value as HaqAnswers["house"])}
            >
              <option value="pakka">Pucca (permanent) house</option>
              <option value="kachcha">Kutcha (temporary) house</option>
              <option value="kiraya">Living on rent</option>
            </select>
          </Field>
          <div className="sm:col-span-2">
            <Field label="9. Does any of these apply to you? (select if yes)">
              <select
                className={selectClass}
                value={answers.special}
                onChange={(e) => set("special", e.target.value as HaqAnswers["special"])}
              >
                <option value="koi-nahi">None of these</option>
                <option value="vidhwa">Widow</option>
                <option value="divyang">Person with disability</option>
                <option value="beti">There is a daughter under 10 at home</option>
                <option value="garbhavati">Pregnant woman</option>
              </select>
            </Field>
          </div>
          <Button type="submit" size="lg" className="w-full text-base sm:col-span-2">
            Check My Eligibility — Free
          </Button>
        </form>

        {showResult && (
          <section id="haq-result" className="mt-10">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              You may be eligible for these {results.length} schemes
            </h2>
            <p className="mt-2 rounded-xl border border-border/60 bg-card/60 p-4 text-sm leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Please note:</strong> This is only an estimate,
              not a guarantee. The final decision is made by the government office or the official
              portal. Bharat AI Sathi is not a government website — always apply on the official
              website.
            </p>
            <div className="mt-6 space-y-4">
              {results.map((scheme) => (
                <SchemeCard key={scheme.id} scheme={scheme} />
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="bg-[oklch(0.62_0.17_155)] text-white hover:opacity-90"
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <Share2 className="h-4 w-4" /> Send to family on WhatsApp
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={async () => {
                  await navigator.clipboard.writeText(shareText);
                  setCopied(true);
                }}
              >
                <Copy className="h-4 w-4" /> {copied ? "Copied!" : "Copy result"}
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/photo-signature-size">
                  Prepare photo and signature size for the form
                </Link>
              </Button>
            </div>
          </section>
        )}

        <section className="mt-14 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
            How the Scheme Eligibility Checker works
          </h2>
          <p>
            Many families in India miss out on government benefits simply because they do not know
            which schemes exist or whether they qualify. A farmer in Punjab may be eligible for PM
            Kisan Samman Nidhi but never apply; a mother in Uttar Pradesh may not know about free
            treatment under Ayushman Bharat; a student in Bihar may miss a scholarship because the
            documents were not ready in time. This free checker solves that first problem. Based on
            your answers, it selects from 20 major government schemes the ones that may apply to you
            — such as PM Kisan, Ayushman Bharat, PM Awas Yojana, e-Shram, scholarships and pensions.
            With every scheme you get a documents checklist and a link to the official website, so
            you can apply directly and avoid repeated visits to government offices.
          </p>
          <h3 className="font-display text-lg font-bold text-foreground">
            How to use it, step by step
          </h3>
          <ol className="list-decimal space-y-2 pl-6">
            <li>Select your state, age group and gender from the drop-down lists.</li>
            <li>
              Choose your occupation — for example farmer, student, shopkeeper, homemaker or
              daily-wage worker.
            </li>
            <li>
              Select your family’s yearly income range and your category (General, OBC, SC or ST).
            </li>
            <li>
              Answer whether you own agricultural land and what kind of house you live in — pucca,
              kutcha or rented.
            </li>
            <li>
              If any special situation applies, such as a widow, a person with disability, a
              daughter under 10 at home, or a pregnant woman in the family, select it in the last
              question.
            </li>
            <li>
              Press the &ldquo;Check My Eligibility — Free&rdquo; button and read your list of
              matching schemes.
            </li>
            <li>
              Tick off the documents you already have in each checklist, collect the missing ones,
              and apply only through the official website link given with the scheme.
            </li>
          </ol>
          <p>
            For example, a small farmer in Haryana with less than ₹3 lakh yearly income and his own
            land may see PM Kisan and crop-related support in his results, while a widowed homemaker
            in Madhya Pradesh living in a kutcha house may see pension and housing schemes instead.
            A Class 12 student in Rajasthan may be shown scholarship options. The result changes
            with your answers, so if you are checking for a parent or spouse, answer the questions
            for that person. You can also send the result to your family on WhatsApp or copy it and
            keep it saved on your phone.
          </p>
          <p>
            Scheme rules change from state to state and from time to time, so always confirm the
            details on the official portal before applying. For detailed step-by-step information on
            each service, see our{" "}
            <Link to="/gov" className="text-primary hover:underline">
              Government Services Guide
            </Link>
            , where every service is explained in simple language.
          </p>
          <h3 className="font-display text-lg font-bold text-foreground">
            Frequently asked questions
          </h3>
          <div className="space-y-3">
            {[
              {
                q: "Is this checker really free? Do I need to log in?",
                a: "Yes, it is completely free and no login is needed. Your answers stay on your own phone; we never ask for your Aadhaar number, bank details or OTP.",
              },
              {
                q: "Does a matching result guarantee that I will get the scheme?",
                a: "No. This is only an estimate based on your answers. The final decision is always made by the government department or the official portal after checking your documents.",
              },
              {
                q: "Where should I apply after checking?",
                a: "Always apply on the official government website linked with each scheme, or at your nearest CSC centre or government office. Bharat AI Sathi is not a government website and does not accept applications.",
              },
              {
                q: "Can I check eligibility for someone else in my family?",
                a: "Yes. Simply answer the nine questions for that person — for example your father, mother or wife — and the result will be based on their situation.",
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

function SchemeCard({ scheme }: { scheme: Scheme }) {
  return (
    <article className="glass rounded-2xl border border-border/60 p-6">
      <h3 className="flex items-center gap-2 font-display text-lg font-bold">
        <CheckCircle2 className="h-5 w-5 shrink-0 text-[oklch(0.72_0.16_155)]" />
        {scheme.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{scheme.benefit}</p>
      <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        Documents checklist
      </p>
      <ul className="mt-2 space-y-1.5 text-sm">
        {scheme.documents.map((doc) => (
          <li key={doc} className="flex items-start gap-2">
            <input type="checkbox" className="mt-1 h-4 w-4 shrink-0" aria-label={doc} />
            <span>{doc}</span>
          </li>
        ))}
      </ul>
      <a
        href={scheme.officialUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
      >
        Official website: {scheme.officialLabel} <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </article>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CheckCircle2, ExternalLink, ShieldCheck, Share2, Copy } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { checkSchemes, INDIAN_STATES, type HaqAnswers, type Scheme } from "@/lib/mera-haq";

const TITLE = "Mera Haq Checker — Apni Sarkari Yojana Check Karo | Bharat AI Sathi";
const DESCRIPTION =
  "2 minute mein jaano aapko kaun si sarkari yojana mil sakti hai, kaun se documents chahiye aur official link kahan hai. Free, bina login. Hum Aadhaar, bank detail ya OTP nahi maangte.";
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

  const shareText = `Mujhe ${results.length} sarkari yojana mil sakti hain (${results
    .slice(0, 3)
    .map((s) => s.name)
    .join(", ")}). Aap bhi 2 minute mein free check karo: ${PAGE_URL}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 pb-16 pt-12 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Mera Haq Checker · ਮੇਰਾ ਹੱਕ ਚੈਕਰ
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-5xl">
          2 minute mein jaano: <span className="text-gradient-tricolor">aapka haq kya hai?</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Kaun si sarkari yojana aapko mil sakti hai, kaun se documents chahiye, aur official link
          kahan hai — sab asaan Hindi/Hinglish mein. Free hai, login ki zaroorat nahi.
        </p>
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[oklch(0.66_0.16_155)]/40 bg-[oklch(0.66_0.16_155)]/10 p-4">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[oklch(0.72_0.16_155)]" />
          <p className="text-base font-semibold">
            Hum Aadhaar number, bank detail ya OTP nahi maangte.{" "}
            <span className="font-normal text-muted-foreground">
              Aapke jawab sirf aapke phone mein rehte hain, kahin bheje nahi jaate.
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
          <Field label="1. Aap kis state mein rehte ho?">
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
          <Field label="2. Aapki umar kitni hai?">
            <select
              className={selectClass}
              value={answers.ageGroup}
              onChange={(e) => set("ageGroup", e.target.value as HaqAnswers["ageGroup"])}
            >
              <option value="under18">18 se kam</option>
              <option value="18-39">18 – 39 saal</option>
              <option value="40-59">40 – 59 saal</option>
              <option value="60plus">60 saal ya zyada</option>
            </select>
          </Field>
          <Field label="3. Aap kaun hain?">
            <select
              className={selectClass}
              value={answers.gender}
              onChange={(e) => set("gender", e.target.value as HaqAnswers["gender"])}
            >
              <option value="mahila">Mahila / Ladki</option>
              <option value="purush">Purush / Ladka</option>
              <option value="anya">Anya</option>
            </select>
          </Field>
          <Field label="4. Aap kya kaam karte ho?">
            <select
              className={selectClass}
              value={answers.occupation}
              onChange={(e) => set("occupation", e.target.value as HaqAnswers["occupation"])}
            >
              <option value="kisan">Kisan (kheti)</option>
              <option value="student">Student (padhai)</option>
              <option value="naukri">Naukri</option>
              <option value="dukaan">Dukaan / chhota business / rehdi</option>
              <option value="ghar">Ghar sambhalne wali/wala</option>
              <option value="mazdoor">Mazdoor / karigar</option>
              <option value="berozgaar">Abhi kaam nahi hai</option>
            </select>
          </Field>
          <Field label="5. Parivaar ki saal ki aamdan kitni hai?">
            <select
              className={selectClass}
              value={answers.income}
              onChange={(e) => set("income", e.target.value as HaqAnswers["income"])}
            >
              <option value="under1">₹1 lakh se kam</option>
              <option value="1-3">₹1 – 3 lakh</option>
              <option value="3-8">₹3 – 8 lakh</option>
              <option value="above8">₹8 lakh se zyada</option>
            </select>
          </Field>
          <Field label="6. Category kya hai?">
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
          <Field label="7. Kya aapke paas kheti ki zameen hai?">
            <select
              className={selectClass}
              value={answers.land}
              onChange={(e) => set("land", e.target.value as HaqAnswers["land"])}
            >
              <option value="haan">Haan, zameen hai</option>
              <option value="nahi">Nahi hai</option>
            </select>
          </Field>
          <Field label="8. Ghar kaisa hai?">
            <select
              className={selectClass}
              value={answers.house}
              onChange={(e) => set("house", e.target.value as HaqAnswers["house"])}
            >
              <option value="pakka">Pakka ghar hai</option>
              <option value="kachcha">Kachcha ghar hai</option>
              <option value="kiraya">Kiraye par rehte hain</option>
            </select>
          </Field>
          <div className="sm:col-span-2">
            <Field label="9. In mein se koi baat aap par lagu hoti hai? (agar hai to chunein)">
              <select
                className={selectClass}
                value={answers.special}
                onChange={(e) => set("special", e.target.value as HaqAnswers["special"])}
              >
                <option value="koi-nahi">Koi nahi</option>
                <option value="vidhwa">Vidhwa mahila</option>
                <option value="divyang">Divyangjan</option>
                <option value="beti">Ghar mein 10 saal se chhoti beti hai</option>
                <option value="garbhavati">Garbhavati mahila</option>
              </select>
            </Field>
          </div>
          <Button type="submit" size="lg" className="w-full text-base sm:col-span-2">
            Mera Haq Check Karo — Free
          </Button>
        </form>

        {showResult && (
          <section id="haq-result" className="mt-10">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Aapko ye {results.length} yojana mil sakti hain
            </h2>
            <p className="mt-2 rounded-xl border border-border/60 bg-card/60 p-4 text-sm leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Dhyaan dein:</strong> Yeh sirf andaza hai, pakki
              guarantee nahi. Pakka faisla sarkari daftar ya official portal ka hoga. Bharat AI
              Sathi government website nahi hai — apply hamesha official website par hi karein.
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
                  <Share2 className="h-4 w-4" /> WhatsApp par parivaar ko bhejo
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
                <Copy className="h-4 w-4" /> {copied ? "Copy ho gaya!" : "Result copy karo"}
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/photo-signature-size">Form ke liye photo/signature size ready karo</Link>
              </Button>
            </div>
          </section>
        )}

        <section className="mt-14 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
            Yeh checker kaise kaam karta hai?
          </h2>
          <p>
            Aapke jawabon ke hisaab se hum 20 badi sarkari yojanaon mein se woh chunte hain jo aap
            par lagu ho sakti hain — jaise PM Kisan, Ayushman Bharat, PM Awas, e-Shram, scholarship
            aur pension. Har yojana ke saath documents ki checklist aur official website ka link
            milta hai, taaki daftar ke chakkar kam lagein.
          </p>
          <p>
            Yojana ke niyam state aur samay ke hisaab se badalte rehte hain, isliye apply karne se
            pehle official portal par jaankari zaroor check karein. Zyada detail ke liye hamari{" "}
            <Link to="/gov" className="text-primary hover:underline">
              Sarkari Guide
            </Link>{" "}
            dekhein, jahan har service ki step-by-step jaankari asaan bhasha mein hai.
          </p>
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

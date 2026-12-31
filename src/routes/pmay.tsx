import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Home, Building2, Percent, AlertTriangle, ExternalLink, CheckCircle2, Landmark } from "lucide-react";

const TITLE = "Pradhan Mantri Awas Yojana (PMAY) - Simple Guide | Bharat AI Sathi";
const DESCRIPTION =
  "प्रधानमंत्री आवास योजना (PMAY) की सरल मार्गदर्शिका: PMAY 2.0 के प्रकार (BLC, AHP, ISS), पात्रता, दस्तावेज़ और आधिकारिक आवेदन लिंक। केवल सरल, सत्यापित जानकारी।";
const URL = "https://www.bharataisathi.com/pmay";

export const Route = createFileRoute("/pmay")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "keywords", content: "PMAY, Pradhan Mantri Awas Yojana, PMAY 2.0, BLC, AHP, ISS, home loan subsidy, government housing scheme india" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "GovernmentService",
          name: "Pradhan Mantri Awas Yojana (PMAY)",
          url: URL,
          description: DESCRIPTION,
          serviceType: "Housing Scheme",
          provider: {
            "@type": "GovernmentOrganization",
            name: "Ministry of Housing and Urban Affairs, Government of India",
            url: "https://pmay-urban.gov.in/",
          },
        }),
      },
    ],
  }),
  component: PmayPage,
});

function PmayPage() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <nav className="mb-6 flex items-center gap-2 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <Link to="/gov" className="hover:text-primary">Government Services</Link>
          <span>/</span>
          <span className="text-foreground">PMAY</span>
        </nav>

        <header>
          <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/40 px-3 py-1 text-xs text-muted-foreground">
            <Landmark className="h-3.5 w-3.5" /> Government Scheme
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
            Pradhan Mantri Awas Yojana (PMAY) - Simple Guide
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            प्रधानमंत्री आवास योजना (PMAY) भारत सरकार की प्रमुख आवास योजना है, जिसका उद्देश्य हर
            परिवार को पक्का घर उपलब्ध कराना है। यह योजना शहरी और ग्रामीण दोनों क्षेत्रों में घर
            खरीदने, बनाने या उसकी मरम्मत करने में सहायता करती है — विशेष रूप से निम्न-आय और
            मध्यम-आय वाले परिवारों के लिए।
          </p>
        </header>

        <section className="mt-10">
          <h2 className="font-display text-xl font-bold sm:text-2xl">PMAY 2.0 के 3 प्रकार</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <TypeCard
              icon={<Home className="h-5 w-5" />}
              title="Beneficiary Led Construction (BLC)"
              hindi="लाभार्थी निर्माण"
            >
              यदि आपके पास अपनी ज़मीन है और वहाँ नया घर बनाना है या पुराने घर की मरम्मत करनी है,
              तो BLC आपके लिए है। सरकार निर्माण या उन्नयन के लिए वित्तीय सहायता देती है।
            </TypeCard>
            <TypeCard
              icon={<Building2 className="h-5 w-5" />}
              title="Affordable Housing in Partnership (AHP)"
              hindi="साझेदारी में किफायती आवास"
            >
              यह तब उपयोगी है जब आप किसी बिल्डर या सरकार की साझेदारी वाली परियोजना से बना-बनाया
              घर खरीदना चाहते हैं। AHP किफायती आवास परियोजनाओं को अनुदान और सहायता देता है।
            </TypeCard>
            <TypeCard
              icon={<Percent className="h-5 w-5" />}
              title="Interest Subsidy Scheme (ISS)"
              hindi="ब्याज सब्सिडी योजना"
            >
              यदि आप गृह ऋण ले रहे हैं, तो ISS के अंतर्गत आपको ब्याज दर पर अनुदान मिलता है। इससे
              मासिक किस्त (EMI) का बोझ कम होता है और घर खरीदना आसान हो जाता है।
            </TypeCard>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl font-bold sm:text-2xl">पात्रता के लिए ज़रूरी बातें</h2>
          <ul className="mt-5 space-y-3 rounded-2xl border border-border/60 bg-card/40 p-5 sm:p-6">
            <EligibilityItem>आपका आधार कार्ड ज़रूरी है।</EligibilityItem>
            <EligibilityItem>आपके परिवार की वार्षिक आय का विवरण चाहिए होगा।</EligibilityItem>
            <EligibilityItem>आपके पास भारत में कहीं भी पक्का घर नहीं होना चाहिए।</EligibilityItem>
            <EligibilityItem>पहले किसी भी सरकारी आवास योजना का लाभ नहीं लिया होना चाहिए।</EligibilityItem>
          </ul>
        </section>

        <section className="mt-8 rounded-2xl border border-[oklch(0.76_0.17_55)]/30 bg-[oklch(0.76_0.17_55)]/10 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[oklch(0.76_0.17_55)]" />
            <div>
              <h3 className="font-display text-base font-semibold sm:text-lg">महत्वपूर्ण सूचना</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                यह वेबसाइट केवल जानकारी के लिए है। आवेदन, आधार सत्यापन और OTP जैसा संवेदनशील
                कार्य केवल आधिकारिक सरकारी पोर्टल पर ही करें। अपना OTP या आधार विवरण किसी
                तीसरे पक्ष की वेबसाइट पर कभी साझा न करें।
              </p>
            </div>
          </div>
        </section>

        <section className="mt-10 flex flex-col items-start gap-4 rounded-2xl border border-border/60 bg-card/40 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="font-display text-xl font-bold">आधिकारिक PMAY वेबसाइट पर जाएँ</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              आवेदन और नवीनतम जानकारी के लिए हमेशा आधिकारिक पोर्टल का ही उपयोग करें।
            </p>
          </div>
          <a
            href="https://pmay-urban.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 sm:text-base"
          >
            आधिकारिक PMAY वेबसाइट पर जाएँ <ExternalLink className="h-4 w-4" />
          </a>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function TypeCard({
  icon,
  title,
  hindi,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  hindi: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-border/60 bg-card/40 p-5 transition hover:border-primary/40">
      <div className="flex items-center gap-2 text-primary">{icon}</div>
      <h3 className="mt-3 font-display text-base font-semibold sm:text-lg">{title}</h3>
      <p className="text-[11px] text-muted-foreground">{hindi}</p>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}

function EligibilityItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-sm text-muted-foreground sm:text-base">
      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      <span>{children}</span>
    </li>
  );
}

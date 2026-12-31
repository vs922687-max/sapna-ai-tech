import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LayoutTemplate, PartyPopper, Shield } from "lucide-react";
import { FootballPoster } from "@/components/football-poster";
import { ModernPosterMaker } from "@/components/modern-poster-maker";
import { PosterMaker } from "@/components/poster-maker";
import { ShopPosterMaker } from "@/components/shop-poster-maker";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { cn } from "@/lib/utils";

const TITLE = "AI Shop and Festival Poster Maker - Your Shop Poster in 5 Seconds";
const DESCRIPTION = "Make festival, sale, birthday, quote and business posters free with modern templates, in Instagram post, WhatsApp status, story and A4 sizes, with your photo and colour themes, all in your browser.";

export const Route = createFileRoute("/poster-maker")({
  head: () => ({
    meta: [
      { title: `${TITLE} | Bharat AI Sathi` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: "https://www.bharataisathi.com/poster-maker" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=JetBrains+Mono:wght@400;700&family=Oswald:wght@700&display=swap" },
    ],
  }),
  component: PosterMakerPage,
});

function PosterMakerPage() {
  const [mode, setMode] = useState<"modern" | "festival" | "football" | "shop">("modern");
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14">
        <header className="mx-auto mb-9 max-w-4xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-poster/30 bg-poster/10 px-3 py-1 text-xs font-semibold text-poster">Made for Indian shops • Free canvas tool</div>
          <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            <span className="text-poster">AI Shop and Festival Poster Maker</span>
            <span className="mt-2 block text-foreground">Your shop poster in 5 seconds</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">Along with festival and football posters, make sale, opening, menu, wishes and new arrival posters too. Everything happens in your browser, and no photo is uploaded to a server.</p>
          <div className="mt-6 inline-flex flex-wrap justify-center rounded-2xl border border-poster/30 bg-card/60 p-1">
            <button
              type="button"
              onClick={() => setMode("modern")}
              className={cn("inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors", mode === "modern" ? "bg-poster text-poster-foreground" : "text-muted-foreground hover:text-foreground")}
            >
              <LayoutTemplate className="h-4 w-4" /> Modern Poster
              <span className="rounded bg-poster px-1.5 py-0.5 text-[9px] font-bold text-poster-foreground">NEW</span>
            </button>
            <button
              type="button"
              onClick={() => setMode("festival")}
              className={cn("inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors", mode === "festival" ? "bg-poster text-poster-foreground" : "text-muted-foreground hover:text-foreground")}
            >
              <PartyPopper className="h-4 w-4" /> Festival Poster
            </button>
            <button
              type="button"
              onClick={() => setMode("football")}
              className={cn("inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors", mode === "football" ? "bg-poster text-poster-foreground" : "text-muted-foreground hover:text-foreground")}
            >
              <Shield className="h-4 w-4" /> Football Poster
              <span className="rounded bg-poster px-1.5 py-0.5 text-[9px] font-bold text-poster-foreground">NEW</span>
            </button>
            <button type="button" onClick={() => setMode("shop")} className={cn("inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors", mode === "shop" ? "bg-poster text-poster-foreground" : "text-muted-foreground hover:text-foreground")}>Shop & Celebration Posters <span className="rounded bg-poster px-1.5 py-0.5 text-[9px] font-bold text-poster-foreground">NEW</span></button>
          </div>
        </header>
        {mode === "modern" ? <ModernPosterMaker /> : mode === "festival" ? <PosterMaker /> : mode === "football" ? <FootballPoster /> : <ShopPosterMaker />}

        <section className="mx-auto mt-16 max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">What this tool does</h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              This free poster maker is made for Indian shops, creators and families who need a
              good-looking poster quickly, without paying a designer. Choose from modern,
              festival, football and shop and celebration designs to make posters for Diwali,
              Rakhi and other festivals, a sale or new shop opening, a menu or price list,
              birthday wishes, quotes and new stock arrivals. Sizes for Instagram posts, WhatsApp
              status, stories and A4 printing are built in, and you can add your own photo and
              pick a colour theme. Everything is made inside your browser, so no photo is
              uploaded to a server.
            </p>
          </div>

          <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">How to use it</h2>
          <ol className="mt-5 list-decimal space-y-3 pl-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <li>Choose a poster type at the top: Modern Poster, Festival Poster, Football Poster, or Shop &amp; Celebration Posters.</li>
            <li>Pick a template that matches your purpose, such as a Diwali greeting, a sale offer or a birthday wish.</li>
            <li>Type your shop name, offer and mobile number, and add your own photo of the shop, the goods or yourself. Your photo stays on your phone or computer.</li>
            <li>Choose the right size: the tall story size for WhatsApp status, the square size for an Instagram post, or A4 for printing and pasting outside the shop.</li>
            <li>Download the poster and share it on WhatsApp status, Facebook and Instagram, ideally one or two days before the festival or sale.</li>
          </ol>

          <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">Five rules for a shop poster that brings customers</h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              <strong className="text-foreground">1. One poster, one message.</strong> If it is a
              sale, show only the sale; if it is a festival greeting, show only the greeting. A
              poster carrying a rate list, a greeting and an opening announcement together will
              be read by nobody. That is why the templates above are made for separate jobs.
            </p>
            <p>
              <strong className="text-foreground">2. Make the shop name the biggest thing.</strong>{" "}
              People look at a WhatsApp status or Instagram poster for only a second or two. Keep
              the shop name and mobile number large enough to read without zooming, because those
              two details are what bring a customer to you. For example, a kirana store in
              Amritsar should show its name and number bigger than the Diwali decoration.
            </p>
            <p>
              <strong className="text-foreground">3. Choose the correct size.</strong> Use the
              tall story size for WhatsApp status, the square size for an Instagram post and A4
              for printing. A poster in the wrong size gets cropped, and the name or number can
              be hidden. A coaching institute announcing new admissions, for instance, should use
              the tall size so the full poster fills the phone screen on status.
            </p>
            <p>
              <strong className="text-foreground">4. Use a real photo.</strong> A poster with a
              photo of your actual shop, goods or yourself builds more trust than a ready-made
              design alone. To clean up the photo first, use our{" "}
              <Link to="/background-remover" className="text-primary hover:underline">
                Background Remover
              </Link>
              , then place the photo on the poster.
            </p>
            <p>
              <strong className="text-foreground">5. Strong colours, very little text.</strong>{" "}
              Red, yellow and green catch the eye fastest on a mobile phone. State the offer in
              one line, such as “Up to 30% off this Diwali”; long explanations belong in the
              shop, not on the poster. For YouTube or Facebook designs, our{" "}
              <Link to="/thumbnail-maker" className="text-primary hover:underline">
                Thumbnail Maker
              </Link>{" "}
              and{" "}
              <Link to="/banner-maker" className="text-primary hover:underline">
                Banner Maker
              </Link>{" "}
              are also free.
            </p>
          </div>

          <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">Frequently asked questions</h2>
          <div className="mt-5 space-y-3">
            {[
              {
                q: "Is it completely free to make a poster?",
                a: "Yes. Pick a template, change the name and number, and download the poster, with no login. Some special designs also offer an HD version, but a normal poster is made free of charge.",
              },
              {
                q: "Is my photo uploaded to a server?",
                a: "No. The poster is made in your browser and the photo stays on your phone or computer, so you can safely use a photo of your shop or your family.",
              },
              {
                q: "Which size should I use for WhatsApp status?",
                a: "For status and stories, choose the tall size, which fills the whole mobile screen. The square size suits an Instagram post, and A4 is right for printing.",
              },
              {
                q: "Can I make a poster in Hindi or Punjabi, and where should I share it?",
                a: "Yes, you can write your text in Hindi, Punjabi or English. Keep the shop name in the language your customers read every day. After downloading, share the poster on WhatsApp status, Facebook and Instagram one or two days before the festival or sale, when the most people will see it. The same poster can also be printed and pasted outside the shop.",
              },
            ].map((f) => (
              <details key={f.q} className="glass rounded-2xl border border-border/60 p-5">
                <summary className="cursor-pointer list-none text-sm font-semibold sm:text-base">
                  {f.q}
                </summary>
                <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

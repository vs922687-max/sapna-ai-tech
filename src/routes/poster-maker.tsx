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

const TITLE = "AI Dukaan Festival Poster Maker - Apni Dukaan Ka Poster 5 Sec Me";
const DESCRIPTION = "Modern templates ke saath festival, sale, birthday, quote aur business posters free banayein — Instagram post, WhatsApp status, story aur A4 sizes, photo aur color themes ke saath, sab browser mein.";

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
            <span className="text-poster">AI Dukaan Festival Poster Maker</span>
            <span className="mt-2 block text-foreground">Apni Dukaan Ka Poster 5 Sec Me</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">Festival aur football ke saath sale, opening, menu, wishes aur new arrival posters bhi banayein. Sab kuch browser mein, koi photo server par upload nahi hoti.</p>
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
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Dukaan ka poster jo sach mein graahak laye — 5 niyam
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              <strong className="text-foreground">1. Ek poster, ek hi baat.</strong> Sale hai to
              sirf sale dikhao, tyohar ki badhai hai to sirf badhai. Ek hi poster mein rate list,
              badhai aur opening sab daal doge to padhne wala kuch bhi nahi padhega. Upar diye
              template isiliye alag-alag kaam ke liye bane hain.
            </p>
            <p>
              <strong className="text-foreground">2. Dukaan ka naam sabse bada.</strong> Log
              WhatsApp status aur Instagram par poster ek-do second hi dekhte hain. Dukaan ka naam
              aur mobile number itna bada rakho ki bina zoom kiye padha jaye — yahi do cheezein
              graahak ko aap tak laati hain.
            </p>
            <p>
              <strong className="text-foreground">3. Sahi size chuno.</strong> WhatsApp status ke
              liye lamba (story) size, Instagram post ke liye chaukor size aur dukaan par chipkane
              ke liye A4 size rakho. Galat size ka poster kat jata hai aur naam-number chhup sakta
              hai.
            </p>
            <p>
              <strong className="text-foreground">4. Apni asal photo lagao.</strong> Dukaan,
              samaan ya apni photo wala poster taiyaar design se zyada bharosa deta hai. Photo ka
              background saaf karna ho to pehle hamara{" "}
              <Link to="/background-remover" className="text-primary hover:underline">
                Background Remover
              </Link>{" "}
              use kar lo, phir photo poster mein daalo.
            </p>
            <p>
              <strong className="text-foreground">5. Rang tez, text kam.</strong> Laal, peela aur
              hara rang mobile par sabse jaldi dikhta hai. Offer ek line mein likho — "Diwali par
              30% tak chhoot" — lambi baat poster par nahi, dukaan par hoti hai. YouTube ya
              Facebook ke liye design chahiye to{" "}
              <Link to="/thumbnail-maker" className="text-primary hover:underline">
                Thumbnail Maker
              </Link>{" "}
              aur{" "}
              <Link to="/banner-maker" className="text-primary hover:underline">
                Banner Maker
              </Link>{" "}
              bhi free hain.
            </p>
          </div>

          <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">Aam sawal</h2>
          <div className="mt-5 space-y-3">
            {[
              {
                q: "Kya poster banana bilkul free hai?",
                a: "Haan. Template chuno, naam-number badlo aur poster download kar lo — bina login ke. Kuch khaas design ke liye HD version ka vikalp bhi milta hai, lekin aam poster free hi banta hai.",
              },
              {
                q: "Meri photo server par upload hoti hai kya?",
                a: "Nahi. Poster aapke browser mein banta hai aur photo aapke phone ya computer par hi rehti hai. Isliye dukaan ya parivaar ki photo bina fikr ke laga sakte ho.",
              },
              {
                q: "WhatsApp status ke liye kaun sa size rakhoon?",
                a: "Status aur story ke liye lamba wala size chuno, jo poori mobile screen par dikhta hai. Instagram post ke liye chaukor aur print ke liye A4 size sahi rehta hai.",
              },
              {
                q: "Hindi ya Punjabi mein poster ban sakta hai?",
                a: "Haan, aap apna text Hindi, Punjabi ya English — teeno mein likh sakte ho. Dukaan ka naam usi bhasha mein rakho jo aapke graahak roz padhte hain.",
              },
              {
                q: "Poster download karke kahan lagaoon?",
                a: "WhatsApp status, Facebook aur Instagram par lagao. Tyohar aur sale ke ek-do din pehle lagane se sabse zyada log dekhte hain. Wahi poster dukaan ke bahar print karke bhi chipkaya ja sakta hai.",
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

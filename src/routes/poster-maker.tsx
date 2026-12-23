import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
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
      </main>
      <SiteFooter />
    </div>
  );
}

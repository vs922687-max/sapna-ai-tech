import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, Eye, Mic, RotateCcw, Share2, Shuffle, Volume2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import {
  CATEGORIES, ENGLISH_PAGE_URL, SENTENCES, dailyIndex, englishShareText, filterSentences,
  progressCounts, speechScore, updateStreak, type Category, type Level, type Mark, type Progress,
} from "@/lib/english-practice";

const TITLE = "English Speaking Practice — Free Daily Sentences with Punjabi & Hindi Meaning | Bharat AI Sathi";
const DESCRIPTION = "Practice English speaking free: daily sentences for job, travel, shopping and phone calls with Punjabi and Hindi meanings, listen and speak practice, no login.";
const KEY = "bharat-ai-sathi:english-progress:v1";

export const Route = createFileRoute("/english-speaking-practice")({
  head: () => ({
    meta: [
      { title: TITLE }, { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" }, { property: "og:url", content: ENGLISH_PAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE }, { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: ENGLISH_PAGE_URL }],
  }),
  component: EnglishPage,
});

function EnglishPage() {
  const [cat, setCat] = useState<Category | "all">("all");
  const [level, setLevel] = useState<Level | "all">("all");
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [practice, setPractice] = useState(false);
  const [rate, setRate] = useState(0.9);
  const [progress, setProgress] = useState<Progress>({ marks: {}, lastDate: "", streak: 0 });
  const [heard, setHeard] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const list = useMemo(() => filterSentences(cat, level), [cat, level]);
  const current = list[Math.min(idx, Math.max(0, list.length - 1))] ?? SENTENCES[0];
  const counts = progressCounts(progress.marks);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      const base: Progress = raw ? JSON.parse(raw) : { marks: {}, lastDate: "", streak: 0 };
      const today = new Date().toISOString().slice(0, 10);
      const p = updateStreak(base, today);
      setProgress(p); localStorage.setItem(KEY, JSON.stringify(p));
      setIdx(dailyIndex(today, SENTENCES.length));
    } catch { /* storage unavailable */ }
  }, []);

  const save = (p: Progress) => { setProgress(p); try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* ignore */ } };
  const mark = (m: Mark) => save({ ...progress, marks: { ...progress.marks, [current.id]: m } });
  const move = (next: number) => { setIdx(((next % list.length) + list.length) % list.length); setRevealed(false); setHeard(null); };

  const speak = () => {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(current.en);
    u.lang = "en-US"; u.rate = rate;
    const voice = speechSynthesis.getVoices().find((v) => v.lang.startsWith("en"));
    if (voice) u.voice = voice;
    speechSynthesis.speak(u);
  };

  const listen = () => {
    const w = window as unknown as { SpeechRecognition?: new () => any; webkitSpeechRecognition?: new () => any };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) { setHeard("Speech recognition is not supported in this browser. Please use Chrome, or practice by listening and repeating aloud."); return; }
    const rec = new SR(); rec.lang = "en-US"; rec.interimResults = false;
    rec.onresult = (e: any) => setHeard(e.results[0][0].transcript as string);
    rec.onerror = () => setHeard("Could not hear clearly. Please try again in a quiet place.");
    rec.start();
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-3xl font-bold">English Speaking Practice</h1>
        <p className="mt-2 text-muted-foreground">Roz English bolo, bina sharmaaye. Har sentence da Punjabi te Hindi matlab naal hai. Free, no login — progress tuhade phone ch hi save hunda hai.</p>
        <p className="mt-3 text-sm">🔥 Streak: <b>{progress.streak} day{progress.streak === 1 ? "" : "s"}</b> · ✅ Known: <b>{counts.known}</b> · 📚 Learning: <b>{counts.learning}</b> / {counts.total}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <Button key={c.id} size="sm" variant={cat === c.id ? "default" : "outline"} onClick={() => { setCat(c.id); setIdx(0); setRevealed(false); }}>{c.label}</Button>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {(["all", "easy", "medium", "hard"] as const).map((l) => (
            <Button key={l} size="sm" variant={level === l ? "secondary" : "ghost"} onClick={() => { setLevel(l); setIdx(0); setRevealed(false); }}>{l === "all" ? "All levels" : l}</Button>
          ))}
          <Button size="sm" variant={practice ? "default" : "outline"} onClick={() => { setPractice(!practice); setRevealed(false); }}>Practice mode {practice ? "ON" : "OFF"}</Button>
        </div>

        <section className="mt-6 rounded-2xl border p-6">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">{current.category} · {current.level} · {Math.min(idx + 1, list.length)} / {list.length}</p>
          {practice && !revealed ? (
            <>
              <p className="mt-4 text-xl font-semibold">{current.pa}</p>
              <p className="mt-1 text-muted-foreground">{current.hi}</p>
              <p className="mt-3 text-sm text-muted-foreground">Pehla English ch bol ke vekho, fer jawab vekho.</p>
              <Button className="mt-4" onClick={() => setRevealed(true)}><Eye className="mr-2 h-4 w-4" /> Show English</Button>
            </>
          ) : (
            <>
              <p className="mt-4 text-2xl font-bold">{current.en}</p>
              <p className="mt-2">{current.pa}</p>
              <p className="text-muted-foreground">{current.hi}</p>
            </>
          )}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Button onClick={speak}><Volume2 className="mr-2 h-4 w-4" /> Listen</Button>
            <label className="text-sm">Speed
              <input type="range" min={0.6} max={1.2} step={0.1} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="ml-2 align-middle" />
            </label>
            <Button variant="outline" onClick={listen}><Mic className="mr-2 h-4 w-4" /> Speak & check</Button>
          </div>
          {heard && (
            <p className="mt-3 rounded-lg bg-muted p-3 text-sm">
              {heard.startsWith("Speech") || heard.startsWith("Could") ? heard : <>You said: “{heard}” — Match: <b>{speechScore(current.en, heard)}%</b>{speechScore(current.en, heard) >= 80 ? " 🎉 Bahut vadhiya!" : " — ik vaar hor try karo."}</>}
            </p>
          )}
          <div className="mt-5 flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => move(idx - 1)}>← Previous</Button>
            <Button variant="outline" onClick={() => move(idx + 1)}>Next →</Button>
            <Button variant="outline" onClick={() => move(Math.floor(Math.random() * list.length))}><Shuffle className="mr-2 h-4 w-4" /> Shuffle</Button>
            <Button variant={progress.marks[current.id] === "known" ? "default" : "outline"} onClick={() => mark("known")}><Check className="mr-2 h-4 w-4" /> I know this</Button>
            <Button variant={progress.marks[current.id] === "learning" ? "secondary" : "outline"} onClick={() => mark("learning")}><RotateCcw className="mr-2 h-4 w-4" /> Still learning</Button>
          </div>
        </section>

        <div className="mt-6 flex flex-wrap gap-2">
          <Button asChild variant="outline"><a href={`https://wa.me/?text=${encodeURIComponent(englishShareText())}`} target="_blank" rel="noreferrer"><Share2 className="mr-2 h-4 w-4" /> WhatsApp share</a></Button>
          <Button variant="outline" onClick={async () => { await navigator.clipboard.writeText(ENGLISH_PAGE_URL); setCopied(true); }}><Copy className="mr-2 h-4 w-4" /> {copied ? "Copied!" : "Copy link"}</Button>
        </div>

        <nav className="mt-8 flex flex-wrap gap-3 text-sm">
          <Link className="underline" to="/background-remover">Background Remover</Link>
          <Link className="underline" to="/mera-haq-checker">Mera Haq Checker</Link>
          <Link className="underline" to="/document-pdf-maker">Document PDF Maker</Link>
          <Link className="underline" to="/deadline-reminder">Deadline Reminder</Link>
        </nav>
      </main>
      <SiteFooter />
    </div>
  );
}

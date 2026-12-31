import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Copy, Download, Mic, MicOff, Save, Share2, Trash2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import {
  VOICE_LANGS, VOICE_NOTES_PAGE_URL, addPunctuation, appendTranscript, noteFilename,
  noteTitle, parseNotes, upsertNote, voiceShareText, wordCount, type VoiceNote,
} from "@/lib/voice-notes";

const TITLE = "Voice to Text Notes — Free Speech to Text in English, Hindi & Punjabi | Bharat AI Sathi";
const DESCRIPTION = "Speak and get text free: voice notes in English, Hindi and Punjabi, edit, save on your device, copy, WhatsApp share or download. No login.";
const KEY = "bharat-ai-sathi:voice-notes:v1";

export const Route = createFileRoute("/voice-to-text-notes")({
  head: () => ({
    meta: [
      { title: TITLE }, { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" }, { property: "og:url", content: VOICE_NOTES_PAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE }, { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: VOICE_NOTES_PAGE_URL }],
  }),
  component: VoicePage,
});

function VoicePage() {
  const [text, setText] = useState("");
  const [interim, setInterim] = useState("");
  const [lang, setLang] = useState<string>("en-IN");
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState<boolean | null>(null);
  const [notes, setNotes] = useState<VoiceNote[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const recRef = useRef<{ stop: () => void } | null>(null);
  const textRef = useRef(text); textRef.current = text;

  useEffect(() => {
    const w = window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown };
    setSupported(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition));
    try { setNotes(parseNotes(localStorage.getItem(KEY))); } catch { /* ignore */ }
    return () => recRef.current?.stop();
  }, []);

  const persist = (next: VoiceNote[]) => { setNotes(next); try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ } };

  const toggle = () => {
    if (listening) { recRef.current?.stop(); setListening(false); return; }
    const w = window as unknown as { SpeechRecognition?: new () => any; webkitSpeechRecognition?: new () => any };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.lang = lang; rec.continuous = true; rec.interimResults = true;
    rec.onresult = (e: any) => {
      let live = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) setText((prev) => appendTranscript(prev, r[0].transcript));
        else live += r[0].transcript;
      }
      setInterim(live);
    };
    rec.onerror = () => { setListening(false); setInterim(""); };
    rec.onend = () => { setListening(false); setInterim(""); };
    recRef.current = rec;
    rec.start(); setListening(true);
  };

  const save = () => {
    if (!text.trim()) return;
    const now = new Date().toISOString();
    const existing = notes.find((n) => n.id === editingId);
    const note: VoiceNote = {
      id: editingId ?? `n-${Date.now()}`,
      title: noteTitle(text), text,
      createdAt: existing?.createdAt ?? now, updatedAt: now,
    };
    persist(upsertNote(notes, note));
    setEditingId(note.id);
  };

  const download = () => {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = noteFilename(noteTitle(text)); a.click();
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-3xl font-bold">Voice to Text Notes</h1>
        <p className="mt-2 text-muted-foreground">Speak, and your words become text — in English, Hindi or Punjabi. Your notes are saved on your own phone. It is free and needs no login.</p>
        <p className="mt-2 text-sm text-muted-foreground">🔒 The microphone runs only when you tap it. Your browser’s speech service converts your voice into text, and saved notes stay on this device.</p>
        {supported === false && (
          <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">Voice typing is not supported in this browser. Please open this page in Chrome for voice input — you can still type or paste notes below and save, copy or download them.</p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <select value={lang} onChange={(e) => setLang(e.target.value)} className="rounded-lg border bg-background px-3 py-2" aria-label="Language">
            {VOICE_LANGS.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
          </select>
          <Button size="lg" disabled={supported === false} onClick={toggle} variant={listening ? "destructive" : "default"}>
            {listening ? <><MicOff className="mr-2 h-5 w-5" /> Stop</> : <><Mic className="mr-2 h-5 w-5" /> Start speaking</>}
          </Button>
          {listening && <span className="text-sm text-red-600">● Listening… speak now</span>}
        </div>
        {interim && <p className="mt-3 rounded-lg bg-muted p-3 text-sm italic">{interim}…</p>}

        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={8}
          placeholder="Speak or type here…"
          className="mt-4 w-full rounded-xl border bg-background p-4" />
        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted-foreground">{wordCount(text)} words · {text.length} characters</span>
          <Button size="sm" variant="outline" onClick={() => setText((t) => addPunctuation(t, "."))}>Full stop .</Button>
          <Button size="sm" variant="outline" onClick={() => setText((t) => addPunctuation(t, ","))}>Comma ,</Button>
          <Button size="sm" variant="outline" onClick={() => setText((t) => addPunctuation(t, "?"))}>Question ?</Button>
          <Button size="sm" variant="outline" onClick={() => setText((t) => addPunctuation(t, "\n"))}>New line</Button>
          <Button size="sm" variant="ghost" onClick={() => { setText(""); setEditingId(null); }}>Clear</Button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Button onClick={save} disabled={!text.trim()}><Save className="mr-2 h-4 w-4" /> Save note</Button>
          <Button variant="outline" disabled={!text.trim()} onClick={async () => { await navigator.clipboard.writeText(text); setCopied(true); }}><Copy className="mr-2 h-4 w-4" /> {copied ? "Copied!" : "Copy"}</Button>
          <Button asChild variant="outline"><a href={`https://wa.me/?text=${encodeURIComponent(voiceShareText(text))}`} target="_blank" rel="noreferrer"><Share2 className="mr-2 h-4 w-4" /> WhatsApp share</a></Button>
          <Button variant="outline" disabled={!text.trim()} onClick={download}><Download className="mr-2 h-4 w-4" /> Download .txt</Button>
        </div>

        {notes.length > 0 && (
          <section className="mt-8">
            <h2 className="text-xl font-semibold">Saved notes</h2>
            <ul className="mt-3 space-y-3">
              {notes.map((n) => (
                <li key={n.id} className="rounded-xl border p-4">
                  <p className="font-medium">{n.title}</p>
                  <p className="text-xs text-muted-foreground">{new Date(n.updatedAt).toLocaleString()} · {wordCount(n.text)} words</p>
                  <p className="mt-2 line-clamp-3 whitespace-pre-wrap text-sm text-muted-foreground">{n.text}</p>
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => { setText(n.text); setEditingId(n.id); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Open / edit</Button>
                    <Button size="sm" variant="ghost" onClick={() => persist(notes.filter((x) => x.id !== n.id))}><Trash2 className="mr-1 h-4 w-4" /> Delete</Button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-14" aria-label="Voice to Text Notes guide">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">What this tool does</h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              Voice to Text Notes turns your spoken words into written text in English, Hindi or
              Punjabi, directly in your browser. It is made for the many moments when typing on
              a phone keyboard is slow or difficult: capturing an idea before you forget it,
              drafting a long WhatsApp message, noting a customer order, or preparing points
              for a class or meeting. You choose the language, tap Start speaking, and watch
              your words appear as you talk. Afterwards you can edit the text, add punctuation
              with one tap, save the note on your device, copy it anywhere, share it on
              WhatsApp, or download it as a text file. There is no login and no charge.
            </p>
          </div>

          <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">How to use it</h2>
          <ol className="mt-5 list-decimal space-y-3 pl-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <li>Select your language first — <strong className="text-foreground">English (India)</strong>, English (US), Hindi or Punjabi. Matching the language to how you actually speak gives the most accurate result.</li>
            <li>Tap <strong className="text-foreground">Start speaking</strong> and allow microphone access when your browser asks. The microphone runs only after your tap.</li>
            <li>Speak clearly at a normal pace, a little closer to the phone in a quiet place. Live words appear while you talk, and finished sentences are added to the note automatically.</li>
            <li>Tap <strong className="text-foreground">Stop</strong> when you finish. Read the note once and correct any name, number or place that the speech service heard incorrectly.</li>
            <li>Use the <strong className="text-foreground">Full stop</strong>, Comma, Question and New line buttons to tidy the text, and check the word and character count below the box.</li>
            <li>Tap <strong className="text-foreground">Save note</strong> to keep it on this device, or Copy, share on WhatsApp, or Download the .txt file for your records.</li>
          </ol>

          <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">Practical examples</h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              A kirana shop owner in Ludhiana can dictate the day’s customer orders and pending
              payments in Punjabi instead of writing them in a register while customers wait. A
              student in Patna can speak revision points in Hindi after a lecture, save the
              note, and copy it into a notebook later. A delivery rider or field worker in
              Indore can record addresses and delivery remarks by voice between stops, then
              share the cleaned text with a supervisor on WhatsApp. A homemaker in Jaipur can
              dictate a monthly grocery list and download it before going to the market. In
              every case, always re-read names, phone numbers, amounts and dates before
              sending, because speech recognition can mishear similar-sounding words.
            </p>
          </div>

          <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">Frequently asked questions</h2>
          <div className="mt-5 space-y-3">
            <details className="glass rounded-2xl border border-border/60 p-5">
              <summary className="cursor-pointer list-none text-sm font-semibold sm:text-base">Which browsers support voice typing here?</summary>
              <p className="mt-2 text-sm text-muted-foreground">Chrome supports the browser speech service best. If your browser does not support it, the page tells you clearly, and you can still type or paste text, then save, copy or download the note as usual.</p>
            </details>
            <details className="glass rounded-2xl border border-border/60 p-5">
              <summary className="cursor-pointer list-none text-sm font-semibold sm:text-base">Where are my saved notes stored?</summary>
              <p className="mt-2 text-sm text-muted-foreground">Saved notes stay in your browser storage on this device, not in an account. Clearing browser data can remove them, so download or copy any important note to a safe place as a backup.</p>
            </details>
            <details className="glass rounded-2xl border border-border/60 p-5">
              <summary className="cursor-pointer list-none text-sm font-semibold sm:text-base">Why did some words come out wrong?</summary>
              <p className="mt-2 text-sm text-muted-foreground">Noise, distance from the microphone, fast speech and mixing languages can confuse recognition. Choose the closest language, speak in shorter sentences in a quiet place, and correct names and numbers by typing before you share.</p>
            </details>
            <details className="glass rounded-2xl border border-border/60 p-5">
              <summary className="cursor-pointer list-none text-sm font-semibold sm:text-base">Can I edit a saved note later?</summary>
              <p className="mt-2 text-sm text-muted-foreground">Yes. Saved notes appear below the editor with their date and word count. Tap Open / edit to load one back into the box, make changes by voice or typing, and save it again, or delete it.</p>
            </details>
          </div>
        </section>

        <nav className="mt-8 flex flex-wrap gap-3 text-sm">
          <Link className="underline" to="/english-speaking-practice">English Speaking Practice</Link>
          <Link className="underline" to="/background-remover">Background Remover</Link>
          <Link className="underline" to="/deadline-reminder">Deadline Reminder</Link>
          <Link className="underline" to="/mera-haq-checker">Mera Haq Checker</Link>
        </nav>
      </main>
      <SiteFooter />
    </div>
  );
}

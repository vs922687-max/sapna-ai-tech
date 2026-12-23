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
        <p className="mt-2 text-muted-foreground">Bolo, te text ban jayega — English, Hindi ja Punjabi ch. Notes tuhade phone ch hi save hunde ne. Free, no login.</p>
        <p className="mt-2 text-sm text-muted-foreground">🔒 Mic sirf tuhade tap karan te chalda hai. Browser di speech service awaaz nu text ch badaldi hai; saved notes sirf is device te rehnde ne.</p>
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
          {listening && <span className="text-sm text-red-600">● Listening… bolo</span>}
        </div>
        {interim && <p className="mt-3 rounded-lg bg-muted p-3 text-sm italic">{interim}…</p>}

        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={8}
          placeholder="Ethe bolo ja likho… Speak or type here."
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

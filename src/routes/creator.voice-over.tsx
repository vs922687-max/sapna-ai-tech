import { createFileRoute, useHydrated } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Play, Square, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CreatorShell, creatorSchema } from "@/components/creator/creator-shell";
import { OutputPanel } from "@/components/creator/output-panel";
import { useCreatorProject } from "@/hooks/use-creator-project";
import { askAi } from "@/lib/ai-client";
import { briefLine, creatorTool } from "@/lib/creator-studio";
import { textareaCls } from "@/components/tools/ui-primitives";

const tool = creatorTool("voice-over");

const FAQS = [
  { q: "Can I download the voice?", a: "The browser speech engine does not give an audio file directly. Listen to the preview, finalise the script, then record it with your phone's screen or voice recorder — or download the voice-over script and narrate it in your editor." },
  { q: "Why can I not see a Hindi voice?", a: "The voice list comes from the voices installed on your device. Install a Hindi text-to-speech voice in your Android or iOS settings and it will start appearing here." },
  { q: "Do speed and pitch work?", a: "Yes — both sliders apply to the live preview, so you can set a natural narration speed." },
  { q: "Can the script be written by AI?", a: "Yes, press “Generate voice-over script with AI” — narration-ready text is created from your project topic." },
];

export const Route = createFileRoute("/creator/voice-over")({
  head: () => ({
    meta: [
      { title: "AI Voice-over Studio — Hindi, English & Punjabi Narration | Bharat AI Sathi" },
      { name: "description", content: "Write or generate a voice-over script and hear it read aloud in Hindi, English or Punjabi with speed and pitch control, right in your browser." },
      { property: "og:title", content: "AI Voice-over Studio — Bharat AI Sathi" },
      { property: "og:description", content: "Write a script and hear the narration in your language straight away." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.bharataisathi.com/creator/voice-over" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.bharataisathi.com/creator/voice-over" }],
    scripts: [{ type: "application/ld+json", children: creatorSchema(tool, FAQS) }],
  }),
  component: VoiceOverPage,
});

function VoiceOverPage() {
  const { project, setOutput, save } = useCreatorProject();
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceUri, setVoiceUri] = useState("");
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [speaking, setSpeaking] = useState(false);
  const [loading, setLoading] = useState(false);
  const hydrated = useHydrated();
  const supported = hydrated && "speechSynthesis" in window;
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  const text = project.outputs.voiceover ?? project.outputs.script ?? "";

  useEffect(() => {
    if (!supported) return;
    const load = () => setVoices(window.speechSynthesis.getVoices());
    load();
    window.speechSynthesis.addEventListener("voiceschanged", load);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", load);
      window.speechSynthesis.cancel();
    };
  }, [supported]);

  const preferred = useMemo(() => {
    const want = project.language === "English" ? "en" : project.language === "Punjabi" ? "pa" : "hi";
    return voices.filter((v) => v.lang.toLowerCase().startsWith(want));
  }, [voices, project.language]);

  const speak = () => {
    if (!supported) { toast.error("Your browser does not support voice preview."); return; }
    if (!text.trim()) { toast.error("Please write a script first."); return; }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.slice(0, 6000));
    const chosen = voices.find((v) => v.voiceURI === voiceUri) ?? preferred[0] ?? voices[0];
    if (chosen) { u.voice = chosen; u.lang = chosen.lang; }
    u.rate = rate;
    u.pitch = pitch;
    u.onend = () => setSpeaking(false);
    u.onerror = () => { setSpeaking(false); toast.error("Voice playback failed."); };
    utterRef.current = u;
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  };

  const stop = () => {
    if (supported) window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  const generateScript = async () => {
    if (!project.topic.trim()) { toast.error("Set a topic in the Content Generator first, or write a script."); return; }
    setLoading(true);
    try {
      const out = await askAi(
        `${briefLine(project)}\n\nWrite ONLY a clean voice-over narration script for ${project.duration}. Narration text only — no headings, no timestamps, no stage directions, no emoji. Short sentences that are easy to read aloud.`,
        "creator",
      );
      setOutput("voiceover", out);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Generation failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <CreatorShell
      tool={tool}
      faqs={FAQS}
      intro={
        <>
          <p>In the Voice-over Studio you can write your narration script or generate it with AI, then hear it read aloud by the voices on your device. Adjust the speed and pitch to set the rhythm you want in the video — when you record, you already know where to pause.</p>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Write or paste the narration text, or press “Generate voice-over script with AI” to create it from your project topic.</li>
            <li>Choose a voice for your language, or leave it on Auto to use the device default.</li>
            <li>Set the speed and pitch sliders and press “Preview voice” to listen.</li>
            <li>Edit the script, then copy, download or save it to your project for recording.</li>
          </ol>
          <p>
            <strong className="text-foreground">Example:</strong> paste a 30-second script, preview it at 1.00x speed, slow it slightly if the lines feel rushed, and note the pauses before you record the final narration in your editor.
          </p>
          <p>This feature uses your browser's speech engine, so nothing is uploaded and no data is spent on playback. A script saved in the Script Generator appears here automatically. The browser does not give a direct audio file, so record the preview or narrate the downloaded script yourself.</p>
        </>
      }
    >
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-muted-foreground">Voice-over script</span>
        <textarea
          value={text}
          onChange={(e) => setOutput("voiceover", e.target.value)}
          placeholder="Write the narration text here…"
          className={textareaCls()}
        />
      </label>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-muted-foreground">Voice ({project.language})</span>
          <select
            value={voiceUri}
            onChange={(e) => setVoiceUri(e.target.value)}
            className="w-full rounded-lg border border-border/60 bg-background/60 px-3 py-2 text-sm outline-none focus:border-primary/60"
          >
            <option value="">Auto ({preferred[0]?.name ?? voices[0]?.name ?? "device default"})</option>
            {(preferred.length ? preferred : voices).map((v) => (
              <option key={v.voiceURI} value={v.voiceURI}>{v.name} — {v.lang}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-muted-foreground">Speed — {rate.toFixed(2)}x</span>
          <input type="range" min={0.5} max={1.6} step={0.05} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full accent-[oklch(0.76_0.17_55)]" />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-muted-foreground">Pitch — {pitch.toFixed(1)}</span>
          <input type="range" min={0.5} max={1.6} step={0.1} value={pitch} onChange={(e) => setPitch(Number(e.target.value))} className="w-full accent-[oklch(0.76_0.17_55)]" />
        </label>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {speaking ? (
          <Button onClick={stop} variant="outline"><Square className="mr-1 h-4 w-4" /> Stop</Button>
        ) : (
          <Button onClick={speak} className="bg-gradient-to-r from-primary to-[oklch(0.68_0.2_30)] text-primary-foreground shadow-glow hover:opacity-90">
            <Play className="mr-1 h-4 w-4" /> Preview voice
          </Button>
        )}
        <Button onClick={generateScript} variant="outline" disabled={loading}>
          {loading ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : <Sparkles className="mr-1 h-4 w-4" />}
          Generate voice-over script with AI
        </Button>
      </div>
      {!supported && (
        <p className="mt-3 text-xs text-destructive">
          Voice preview is not available in this browser — download the script and use it in your editor.
        </p>
      )}

      <div className="mt-6">
        <OutputPanel
          value={text}
          onChange={(v) => setOutput("voiceover", v)}
          onSave={() => { save(); toast.success("Voice-over script saved"); }}
          filename={`voiceover-${project.topic || "bharat-ai-sathi"}`}
          minHeight={200}
          emptyHint="Copy and Download options will appear here after you write the script."
        />
      </div>
    </CreatorShell>
  );
}
